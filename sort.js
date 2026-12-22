// Sort records without changing the input array or touching the page.
function sortPeople(people, column, direction = 'asc') {
  const sign = direction === 'desc' ? -1 : 1;

  return [...people].sort((a, b) => {
    const comparison = column === 'score'
      ? a.score - b.score
      : a.name.localeCompare(b.name);

    return sign * comparison;
  });
}

// Jest loads this file with require(); a plain browser script has no module.
if (typeof module !== 'undefined') {
  module.exports = { sortPeople };
}
