  const filter  = document.getElementById('filter');
  const options = document.getElementById('featured_concepts_list');
  const boxes   = options.querySelectorAll('input[type=checkbox]');
  const count   = document.getElementById('count');

  const updateCount = () =>
    count.textContent = options.querySelectorAll(':checked').length + ' selected';

  // Enter in the filter box must not submit the form
  filter.addEventListener('keydown', e => {
    if (e.key === 'Enter') e.preventDefault();
  });

  filter.addEventListener('input', () => {
    const q = filter.value.toLowerCase();
    options.querySelectorAll('label').forEach(l => {
      l.hidden = !stripDiacritics(l.textContent.toLowerCase()).includes(q);
    });
  });

  if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', updateCount);
} else {
  updateCount();
}

  options.addEventListener('change', updateCount);

  document.getElementById('clear').addEventListener('click', () => {
    boxes.forEach(b => b.checked = false);
    updateCount();
  });