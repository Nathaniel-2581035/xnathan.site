// Tombol menu untuk layar HP dan tablet (di bawah 1024px)
const tombolMenu = document.getElementById('tombol-menu');
const menuUtama = document.getElementById('menu-utama');

function tutupMenu() {
  menuUtama.classList.add('hidden');
  tombolMenu.setAttribute('aria-expanded', 'false');
}

tombolMenu.addEventListener('click', () => {
  const sedangBuka = tombolMenu.getAttribute('aria-expanded') === 'true';
  tombolMenu.setAttribute('aria-expanded', String(!sedangBuka));
  menuUtama.classList.toggle('hidden');
});

// Tutup menu setelah link dipilih (HP)
menuUtama.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    if (window.innerWidth < 1024) tutupMenu();
  })
);

// Tombol Escape juga menutup menu
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && tombolMenu.getAttribute('aria-expanded') === 'true') {
    tutupMenu();
    tombolMenu.focus();
  }
});
