(() => {
  const doc = document;

  const lbRegex = /(?:^|\s|[^\p{L}])Лб(?:$|\s|[^\p{L}])/u;
  const cells = [...doc.querySelectorAll('td, th')].filter(
    (el) => !el.querySelector('td, th') && lbRegex.test(el.textContent || '')
  );

  let count = 0;

  for (const el of cells) {
    const row = el.closest('tr');
    const isMatch = Boolean(row);
    if (!isMatch) continue;

    el.style.setProperty('background-color', '#fff3b0', 'important');
    el.style.setProperty('color', '#1f2937', 'important');
    el.style.setProperty('border', '2px solid #d97706', 'important');
    el.style.setProperty('font-weight', '600', 'important');
    count++;
  }

  if (!count) {
    const leafElements = [...doc.querySelectorAll('body *')].filter(
      (el) => el.children.length === 0 && /\bЛб\b/u.test(el.textContent || '')
    );

    for (const el of leafElements) {
      const box = el.closest('td, th') || el;
      box.style.setProperty('background-color', '#fff3b0', 'important');
      box.style.setProperty('color', '#1f2937', 'important');
      box.style.setProperty('outline', '2px solid #d97706', 'important');
      count++;
    }
  }

  const oldToast = doc.getElementById('nure-lb-toast');
  if (oldToast) oldToast.remove();

  const toast = doc.createElement('div');
  toast.id = 'nure-lb-toast';
  toast.textContent = `Підсвічено комірок з Лабораторними роботами: ${count}`;

  Object.assign(toast.style, {
    position: 'fixed',
    right: '16px',
    bottom: '16px',
    zIndex: '999999',
    padding: '10px 14px',
    borderRadius: '8px',
    background: '#111827',
    color: '#fff',
    font: '14px/1.2 sans-serif',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
  });

  doc.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
})();