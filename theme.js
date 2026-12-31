(() => { let saved; try { saved = localStorage.getItem('lily-theme'); } catch {} document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light'; })();
