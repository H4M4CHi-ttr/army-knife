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

The tool uses parse5 to turn the fragment into a plain data tree. This
may repair malformed markup or insert elements such as `tbody`. CSS
Select matches tag, ID, class, attribute, combinator, and structural
selectors, including `:has()`, `:is()`, `:not()`, `:where()`,
`:empty`, and the first, last, and only child/of-type pseudo-classes.
Each branch inside `:has()` accepts a compound selector with an optional
leading `>`, `+`, or `~`. Pseudo-elements, namespaces, `:scope`, `:nth-*`,
interactive states, and nested template contents are outside the
supported subset. CSS Select and CSS What may differ from browser
matching and syntax acceptance, for example for classes containing
non-ASCII whitespace and unescaped IDs starting with a digit. Text
previews collapse whitespace and can contain text from hidden elements.

The tool accepts up to 16 KiB of UTF-8 HTML, 512 UTF-8 bytes for the
selector, 250 elements, 12 levels of HTML nesting, 32 selector
components, and 3 levels of nested selector functions. Descendant
combinators, general-sibling combinators, and `:has()` may occur up to four
times combined, including at most one general-sibling combinator. To keep
the count accurate, an out-of-bounds input is rejected as a whole. Long
tag names and text are shortened to at most 32 and 160 UTF-16 code units,
respectively, including the ellipsis.

Up to 2,048 combined UTF-16 code units run immediately. Larger inputs
use the shared 800 ms countdown and a cancellable Worker, with manual
apply also available. Matching checks its 250 ms budget between elements,
and the Worker has a five-second watchdog including startup. Scripts,
handlers, and resource URLs are ordinary strings throughout parsing and
matching. Input and results stay in memory in the open tool.

CSS Select and CSS What use the BSD-2-Clause license. The distribution
includes original JavaScript dependency notices in
`licenses/javascript-dependencies.md`.
