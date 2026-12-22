const { sortPeople } = require('../../sort');

const beth = { name: 'Beth', score: 10 };
const cal = { name: 'Cal', score: 1 };
const ada = { name: 'Ada', score: 2 };

test('sorts whole records by numeric score without changing the input', () => {
  const people = [beth, cal, ada];

  expect(sortPeople(people, 'score')).toEqual([cal, ada, beth]);
  expect(people).toEqual([beth, cal, ada]);
});

test('can sort names in descending order', () => {
  expect(sortPeople([beth, cal, ada], 'name', 'desc')).toEqual([cal, beth, ada]);
});
