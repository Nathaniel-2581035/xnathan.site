// Validasi formulir pendaftaran mahasiswa (formulir demonstrasi).
// Data TIDAK dikirim atau disimpan ke mana pun.
const form = document.getElementById('form-daftar');
const ringkasan = document.getElementById('ringkasan-error');
const pesanSukses = document.getElementById('pesan-sukses');

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const POLA_ANGKA = /^[0-9]+$/;
const MIN_DIGIT_HP = 10;

// Aturan tiap field: kembalikan pesan error, atau '' kalau valid
const aturan = {
  nama: (v) => (v ? '' : 'Nama lengkap wajib diisi.'),
  nim: (v) => (v ? '' : 'NIM wajib diisi.'),
  email: (v) => {
    if (!v) return 'Email wajib diisi.';
    if (!POLA_EMAIL.test(v)) return 'Format email tidak valid. Contoh: nama@contoh.com';
    return '';
  },
  fakultas: (v) => (v ? '' : 'Pilih fakultas/jurusan.'),
  tanggal: (v) => (v ? '' : 'Tanggal lahir wajib diisi.'),
  gender: (v) => (v ? '' : 'Pilih jenis kelamin.'),
  alamat: (v) => (v ? '' : 'Alamat wajib diisi.'),
  telepon: (v) => {
    if (!v) return 'Nomor telepon wajib diisi.';
    if (!POLA_ANGKA.test(v)) return 'Nomor telepon hanya boleh berisi angka (tanpa spasi, +, atau -).';
    if (v.length < MIN_DIGIT_HP) return `Nomor telepon minimal ${MIN_DIGIT_HP} digit (sekarang ${v.length}).`;
    return '';
  },
};

const labelField = {
  nama: 'Nama Lengkap',
  nim: 'NIM',
  email: 'Email',
  fakultas: 'Fakultas/Jurusan',
  tanggal: 'Tanggal Lahir',
  gender: 'Jenis Kelamin',
  alamat: 'Alamat',
  telepon: 'Nomor Telepon',
};

function ambilNilai(nama) {
  if (nama === 'gender') {
    const dipilih = form.querySelector('input[name="gender"]:checked');
    return dipilih ? dipilih.value : '';
  }
  return form.elements[nama].value.trim();
}

function elemenFokus(nama) {
  return nama === 'gender' ? form.querySelector('input[name="gender"]') : form.elements[nama];
}

function setError(nama, pesan) {
  const elPesan = document.getElementById(`error-${nama}`);
  elPesan.textContent = pesan;
  elPesan.hidden = !pesan;

  const target = nama === 'gender' ? form.querySelectorAll('input[name="gender"]') : [form.elements[nama]];
  target.forEach((el) => {
    if (pesan) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  });
  if (nama === 'gender') {
    document.getElementById('grup-gender').classList.toggle('border-[#d63a3b]', Boolean(pesan));
  }
}

function validasiField(nama) {
  const pesan = aturan[nama](ambilNilai(nama));
  setError(nama, pesan);
  return pesan;
}

// Hapus error begitu field diperbaiki
Object.keys(aturan).forEach((nama) => {
  const target = nama === 'gender' ? form.querySelectorAll('input[name="gender"]') : [form.elements[nama]];
  target.forEach((el) => {
    const event = el.tagName === 'SELECT' || el.type === 'radio' || el.type === 'date' ? 'change' : 'input';
    el.addEventListener(event, () => {
      if (el.getAttribute('aria-invalid') === 'true') validasiField(nama);
    });
    el.addEventListener('blur', () => {
      if (ambilNilai(nama)) validasiField(nama);
    });
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  pesanSukses.hidden = true;

  const daftarError = [];
  Object.keys(aturan).forEach((nama) => {
    const pesan = validasiField(nama);
    if (pesan) daftarError.push({ nama, pesan });
  });

  if (daftarError.length > 0) {
    ringkasan.innerHTML = '';
    const judul = document.createElement('p');
    judul.className = 'font-semibold';
    judul.textContent = `Ada ${daftarError.length} isian yang perlu diperbaiki:`;
    const list = document.createElement('ul');
    list.className = 'mt-2 list-disc space-y-1 pl-5';
    daftarError.forEach(({ nama, pesan }) => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${elemenFokus(nama).id}`;
      link.className = 'underline hover:no-underline';
      link.textContent = `${labelField[nama]}: ${pesan}`;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        elemenFokus(nama).focus();
      });
      li.append(link);
      list.append(li);
    });
    ringkasan.append(judul, list);
    ringkasan.hidden = false;
    elemenFokus(daftarError[0].nama).focus();
    return;
  }

  // Semua valid: tampilkan pesan jujur, lalu kosongkan form
  ringkasan.hidden = true;
  const nama = ambilNilai('nama');
  form.reset();
  Object.keys(aturan).forEach((n) => setError(n, ''));
  pesanSukses.querySelector('[data-nama]').textContent = nama;
  pesanSukses.hidden = false;
  pesanSukses.focus();
});

form.addEventListener('reset', () => {
  ringkasan.hidden = true;
  Object.keys(aturan).forEach((n) => setError(n, ''));
});
