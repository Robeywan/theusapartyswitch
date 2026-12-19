import {execFileSync} from 'node:child_process';
const steps = [
  ['src/build.mjs'], ['--test','test/tools.test.mjs'],
  ['.wcag/check.cjs'], ['test/site.mjs']
];
for (const args of steps) execFileSync(process.execPath,args,{stdio:'inherit'});
