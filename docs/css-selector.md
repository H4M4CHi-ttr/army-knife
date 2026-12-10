# CSS selector tester

Paste an HTML fragment and a CSS selector. The result shows the exact
number of matches and up to 50 rows in tree order. Each path numbers all
element siblings from 1 at each level. For example, `article[1] › span[2]`
points to the second element child of the first top-level article.
Copy exports the count, number of omitted rows, and visible rows as JSON.

Load the sample and try `article.product:has(> [data-sku="tea"]) > .price`.
Only the green tea price, $12, should match. Delete the green tea article
and leave the ceramic cup article in place. The same selector now matches
zero elements. Use `.price` with both articles to see two matches.

## Scope and limits

The browser parses the input as the contents of a detached HTML template
and runs its native selector engine on the fragment. It may repair
malformed markup or insert elements such as `tbody`. Results use the
parsed tree and that browser's selector support. The fragment has no
rendered page styles or interactive state, and nested template contents
form separate trees. The fragment itself is not an element, so `:scope > div` does not target
its top-level divs. Pseudo-elements such as `::before` are outside the
result set. Text previews collapse whitespace and may include text
from hidden elements because they use `textContent`. Paths and previews
mark shortened tag names and text with an ellipsis.

The tool accepts up to 16 KiB of UTF-8 HTML, 512 UTF-8 bytes for the
selector, 250 elements, and 12 levels of nesting. The selector budget
counts up to 10 runs of CSS whitespace, one tilde, six opening parentheses,
and eight commas, including characters inside quoted strings. To keep the
count accurate, an out-of-bounds input is rejected as a whole. Long tag
names and text are shortened to at most 32 and 160 UTF-16 code units
respectively, including the ellipsis.

Up to 2,048 combined UTF-16 code units run immediately. Larger inputs
use the shared 800 ms countdown and manual apply. You can cancel a
pending check. Each native check is synchronous, and a result that
takes more than 250 ms is discarded when control returns to the app.
Scripts, event handlers, and resource references remain inert inside
the template. Input and results stay in memory in the open tool.
