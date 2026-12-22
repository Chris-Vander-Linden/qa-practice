const people = [
  { name: 'Beth', score: 10 },
  { name: 'Cal', score: 1 },
  { name: 'Ada', score: 2 }
];

const tbody = document.querySelector('#score-rows');
const nameButton = document.querySelector('#sort-by-name');
const scoreButton = document.querySelector('#sort-by-score');

let sortedColumn;
let direction = 'desc';

function renderRows(rows) {
  tbody.replaceChildren();

  for (const { name, score } of rows) {
    const row = tbody.insertRow();
    row.insertCell().textContent = name;
    row.insertCell().textContent = score;
  }
}

function sortAndRender(column) {
  direction = sortedColumn === column && direction === 'asc' ? 'desc' : 'asc';
  sortedColumn = column;

  renderRows(sortPeople(people, column, direction));
  nameButton.className = column === 'name' ? direction : '';
  scoreButton.className = column === 'score' ? direction : '';
}

nameButton.addEventListener('click', () => sortAndRender('name'));
scoreButton.addEventListener('click', () => sortAndRender('score'));

renderRows(people);
