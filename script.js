const search = document.getElementById('search');
const cards = [...document.querySelectorAll('.course-card')];
const empty = document.getElementById('empty');
search.addEventListener('input', () => {
  const q = search.value.trim().toLocaleLowerCase('fa');
  let visible = 0;
  cards.forEach(card => {
    const haystack = (card.innerText + ' ' + card.dataset.search).toLocaleLowerCase('fa');
    const show = haystack.includes(q);
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });
  empty.style.display = visible ? 'none' : 'block';
});
