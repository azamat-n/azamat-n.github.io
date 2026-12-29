for (const opener of document.querySelectorAll('[data-case]')) {
  const panel = document.getElementById(opener.dataset.case);
  opener.addEventListener('click', () => {
    panel.showModal();
    panel.scrollTop = 0;
  });
  panel.addEventListener('click', event => {
    if (event.target === panel) panel.close();
  });
}

const copy = document.getElementById('copy');
const notice = document.getElementById('notice');
let clearMessage;
copy.addEventListener('click', async () => {
  const address = document.querySelector('.mail').getAttribute('href').slice(7);
  try {
    await navigator.clipboard.writeText(address);
    notice.textContent = 'Скопировано';
  } catch {
    notice.textContent = 'Выделите адрес и скопируйте вручную';
  }
  clearTimeout(clearMessage);
  clearMessage = setTimeout(() => { notice.textContent = ''; }, 3500);
});
