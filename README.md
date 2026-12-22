# QA Practice

A three-row sortable table for learning how to test JavaScript. No framework, backend, or random data.

## Follow the code

1. `index.html` is the page. It loads `sort.js` before `app.js`.
2. `app.js` owns the sample data, button clicks, and drawing rows in the page.
3. `sort.js` takes an array of people and returns a sorted copy. It doesn't know about the page.
4. `tests/unit/sort.test.js` calls that same function with fixed input.

Open `index.html` directly in Firefox. Click **Sort by score** once for Cal 1, Ada 2, Beth 10, and again to reverse the order. Click **Sort by name** to start a new ascending sort.

Run the unit tests with `npm test` (run `npm ci` first on a fresh checkout).

## One experiment

In `sort.js`, temporarily swap `a.score - b.score` for `String(a.score).localeCompare(String(b.score))`. Run the tests again. The score test should fail because text sorting puts 10 before 2. Undo the change and rerun.

A future Playwright test can click the button and check the visible rows. The Jest tests don't check that the button works.
