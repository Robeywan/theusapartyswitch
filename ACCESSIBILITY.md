# Screen reader audit

The [WCAG 2.2 Level AA review](https://github.com/Robeywan/theusapartyswitch/blob/main/.github/wcag/AUDIT.md) covers keyboard, visual and interaction checks alongside this earlier review.

This review covers the interactive American Political History Atlas and its linked reading collections. The [Atlas index](https://americanpoliticalhistory.com/atlas/index.html) works with scripting disabled.

## Findings and fixes

| What a reader encountered | Change |
| --- | --- |
| Short codes were hard to identify in a list of links. | Citation links include publication titles. Map abbreviations include the full jurisdiction and election result. |
| A year page put 51 links ahead of the election table. | Each year offers a direct jump to a focusable results heading. The interactive map has a keyboard shortcut to a state list. |
| Movement between views, tabs, history entries and filter results could lose the reader’s place. | Navigation updates titles and focus. Returning to the directory restores the originating link. A stable selector retains focus when a state changes. |
| A missing result could sound like silence. | Search counts, selected jurisdictions, timeline changes and empty states use status messages. A blank question clears stale results and gives an inline error. |
| Some tables repeated headings, used silent dashes or left percentages ambiguous. | Tables use captions, row and column headers, explicit missing-value descriptions and spoken percentage units. Map and survey tables can scroll within the reading column. |

## Verification and scope

- The automated build checks all 2,297 reading pages, 612 tables, 238 annual maps, 169 profiles and 93 prepared answers. Tests check markup and simulated keyboard events. Run `node tools/build.cjs` and `node tools/check.cjs`.
- Browser checks covered the interactive views, static page templates, the keyboard flows below and a narrow viewport. The axe-core 4.14.1 audit ran locally. Decorative backgrounds limit automatic contrast measurements. Check foreground contrast manually when changing themes.
- A Windows Narrator spot check in Microsoft Edge confirmed an announcement of the 1964 state results heading and electoral table. Other flows were checked with the browser accessibility tree, keyboard operation and automated tests. No other screen reader was tested. This is a scoped engineering audit. It does not establish full WCAG conformance.

## Repeatable checks for future releases

1. Use Tab from the start of a reading page. Follow the skip link. Check the page title, heading order and landmark list. Open a source and return to the article.
2. Open the 1964 timeline. Move one year, open a flag explanation, compare elections and pause playback. Confirm the focus stays on the control and announcements give the new context.
3. Use the state-list shortcut. Select Alabama and switch among the story, documents and state tabs with arrow keys. Check the 2026 Senate snapshot separately. Follow the link to the reading table and check the announced jurisdiction, column heading and value.
4. Filter the directory, show more results, open a profile and follow a citation. Return to the directory and verify focus. Page through the source library and try a search with no matches.
5. Open Ask the Atlas, submit a blank question, choose a suggested question and follow a citation. Close with Escape. Verify that focus returns to the control used to open the dialog.
6. Disable scripts, open the Atlas index, and navigate to a year, a party and a source. At phone width, verify long tables scroll separately and that the body stays within the viewport.

Use the [W3C tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), [table header tutorial](https://www.w3.org/WAI/tutorials/tables/two-headers/) and [status message guidance](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) when extending these controls.
