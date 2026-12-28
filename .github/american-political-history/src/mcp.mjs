import {createMcpHandler, McpServer} from '@modelcontextprotocol/server';
import {z} from 'zod';
import {compareElections, fetchRecord, presidentialElection, ResearchError, searchRecords, senateSnapshot} from './research.mjs';

const url = z.string().url();
const year = z.number().int().min(1789).max(2026);
const stateCode = z.string().regex(/^[a-zA-Z]{2}$/).optional()
  .describe('U.S. Postal Service state code, such as MS, or DC. Omit for the national or multistate view.');
const name = z.string();
const nullableName = name.nullable();
const identity = z.object({id:name, title:name, url});
const citations = z.array(identity.extend({originalUrl:url.nullable()}));
const allocation = z.object({
  candidate:name, party:nullableName, partyCode:nullableName, votes:z.number()
});
const stateAllocation = z.object({
  stateCode:name, state:name, status:z.enum(['recorded','no-recorded-allocation','tied-leading-groups']),
  total:z.number().nullable(), split:z.boolean(), leadingParty:nullableName, allocations:z.array(allocation), url,
  note:nullableName, certificates:z.object({ascertainment:url,vote:url}).nullable()
});
const voteTotals = z.object({
  status:name, round:name, certified:z.boolean(), totalVotes:z.number(),
  candidates:z.array(z.object({
    candidate:name, party:nullableName, votes:z.number(), percent:z.number().nullable()
  }))
});
const senateContest = z.object({
  stateCode:name, state:name, electionHeld:z.boolean(), electionDate:nullableName, status:name,
  candidate:nullableName, party:nullableName, certified:z.boolean(), certifiedOn:nullableName, note:nullableName, url,
  sourceIds:z.array(name), voteTotals:voteTotals.nullable()
});

const hints = {readOnlyHint:true, destructiveHint:false, idempotentHint:true, openWorldHint:false};
const securitySchemes = [{type:'noauth'}];
const instructions = [
  'Search the public American Political History Atlas and fetch the most relevant records before explaining historical claims.',
  'Cite the returned Atlas record and its supporting source URLs. Distinguish the Atlas overview from the original source.',
  'The presidential tools report counted electoral allocations. Preserve splits, ties, missing allocations and the differences in pre-1804 vote counting.',
  'Report the 2026 Senate data with its as-of date and distinguish media projections, unofficial counts and certified returns.',
  'Explain gaps or ambiguous party names from the archive. The Atlas is a selective historical reference without personal records, political recommendations or write actions.'
].join(' ');

const definitions = [
  {
    name:'search', title:'Search the history atlas',
    description:'Find citable records in the public Atlas by topic, party, candidate, place, election, source title or source ID. Returns up to ten matching records with stable IDs and URLs. Use fetch to read a found record.',
    input:z.object({query:z.string().trim().min(1).max(160).describe('Short historical search terms, a name, a place, an election year or a public Atlas source identifier.')}).strict(),
    output:z.object({results:z.array(identity)}),
    run:(catalog, {query}) => searchRecords(catalog, query)
  },
  {
    name:'fetch', title:'Read an Atlas record and its citations',
    description:'Read a public record identified by an exact ID returned by search. Returns the Atlas text and the source links the record cites. Source records include a bibliographic description and original link where available.',
    input:z.object({id:z.string().min(3).max(160).describe('The exact public record ID returned by search, including its prefix, such as party:aph-federalist-party.')}).strict(),
    output:identity.extend({
      text:name, metadata:z.looseObject({type:name, sources:citations, related:z.array(z.looseObject({title:name,url}))})
    }),
    run:(catalog, {id}) => fetchRecord(catalog, id)
  },
  {
    name:'get_presidential_election', title:'Get presidential electoral votes',
    description:'Look up one completed U.S. presidential election between 1789 and 2024, including national totals and state-by-state electoral allocations. Supply a state code to inspect that state and any split. The tool reports electoral votes, including the pre-1804 counting rules.',
    input:z.object({year:year.describe('Actual presidential election year, for example 1964 or 2020.'), stateCode}).strict(),
    output:z.object({
      year, metric:name, winner:name, winnerParty:nullableName, caveat:name, url, details:z.array(name),
      reading:name, images:z.array(z.object({
        caption:name, alt:name, credit:name, rights:name, originalUrl:url, sourceId:name, imageUrl:url
      })),
      nationalTotals:z.array(z.object({candidate:name,votes:z.number(),url})),
      states:z.array(stateAllocation), sources:citations
    }),
    run:presidentialElection
  },
  {
    name:'compare_presidential_elections', title:'Compare presidential elections',
    description:'Compare the leading electoral allocation groups in two completed presidential elections. Returns both recorded allocations and a changed, unchanged or not comparable label. Specify a state for a shorter comparison.',
    input:z.object({
      earlierYear:year.describe('The earlier presidential election year.'),
      laterYear:year.describe('The later presidential election year.'),
      stateCode
    }).strict(),
    output:z.object({
      earlierYear:year, laterYear:year, earlierMetric:name, laterMetric:name, caveat:name, earlierUrl:url, laterUrl:url,
      states:z.array(z.object({
        stateCode:name, state:name, status:z.enum(['changed','unchanged','not-comparable']),
        electorChange:z.number().nullable(), distributionChanged:z.boolean().nullable(),
        earlier:stateAllocation, later:stateAllocation
      })), sources:citations
    }),
    run:compareElections
  },
  {
    name:'get_senate_2026', title:'Read the dated 2026 Senate snapshot',
    description:'Retrieve the archive’s 2026 U.S. Senate election reporting by state or for all contests. Returns the reporting date, media race-call status, separate unofficial counts when recorded, and the supporting citations.',
    input:z.object({stateCode}).strict(),
    output:z.object({
      asOfDate:name, electionDate:name, warning:name, coverage:z.looseObject({}), url,
      contests:z.array(senateContest), sources:citations
    }),
    run:senateSnapshot
  }
];

export function createAtlasHandler(readCatalog, version) {
  return createMcpHandler(() => {
    const server = new McpServer({name:'american-political-history', title:'American Political History', version}, {instructions});
    for (const tool of definitions) {
      server.registerTool(tool.name, {
        title:tool.title, description:tool.description,
        inputSchema:tool.input, outputSchema:tool.output,
        annotations:hints, _meta:{securitySchemes}
      }, async args => {
        try {
          const result = tool.run(await readCatalog(), args);
          return {structuredContent:result, content:[{type:'text', text:JSON.stringify(result)}]};
        } catch (error) {
          return {isError:true, content:[{
            type:'text', text:error instanceof ResearchError ? error.message :
              'The Atlas could not prepare this result. Try again or use https://americanpoliticalhistory.com/atlas/index.html.'
          }]};
        }
      });
    }
    return server;
  }, {maxRequestBodySize:16 * 1024, maxSubscriptions:0, responseMode:'json',
    logger:{debug(){}, info(){}, warn(){}, error(){}}, onerror(){}});
}
