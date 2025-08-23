const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
  if (window.innerWidth <= 600) {
    sidebar.classList.toggle('open');
  } else {
    sidebar.classList.toggle('closed');
  }
});
