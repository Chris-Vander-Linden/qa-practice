test('fills the table with the starting rows before any clicks', () => {
  const rows = [];
  const tbody = {
    replaceChildren: () => { rows.length = 0; },
    insertRow() {
      const cells = [];
      rows.push(cells);
      return {
        insertCell() {
          const cell = {};
          cells.push(cell);
          return cell;
        }
      };
    }
  };
  const button = { addEventListener() {} };
  global.document = {
    querySelector: (selector) => selector === '#score-rows' ? tbody : button
  };

  try {
    require('../../app.js'); // Loading the app triggers the first render.
    expect(rows.map((row) => row.map((cell) => cell.textContent))).toEqual([
      ['Beth', 10],
      ['Cal', 1],
      ['Ada', 2]
    ]);
  } finally {
    delete global.document;
  }
});
