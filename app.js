// 註冊 service worker：可加到主畫面，離線也開得起來
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

const tabs = document.querySelectorAll('.tab');
const views = document.querySelectorAll('.view');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const name = tab.dataset.view;
    tabs.forEach(t => t.classList.toggle('active', t === tab));
    views.forEach(v => {
      const on = v.id === 'view-' + name;
      v.classList.toggle('active', on);
      if (on) {
        v.scrollTop = 0;
        v.style.animation = 'none';
        void v.offsetWidth;
        v.style.animation = '';
      }
    });
  });
});
