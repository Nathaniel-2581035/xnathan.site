// Ambil satu post dari JSONPlaceholder.
// NIM 2581035 -> dua digit terakhir "35" -> post ID 35.
const NIM = '2581035';
const POST_ID = Number(NIM.slice(-2)) || 100; // "07" -> 7, "00" -> 100
const API_URL = `https://jsonplaceholder.typicode.com/posts/${POST_ID}`;

const elStatus = document.getElementById('status-post');
const elKartu = document.getElementById('kartu-post');
const elId = document.getElementById('post-id');
const elUser = document.getElementById('post-user');
const elJudul = document.getElementById('post-judul');
const elIsi = document.getElementById('post-isi');
const elUrl = document.getElementById('post-url');
const tombolMuat = document.getElementById('tombol-muat');

elUrl.textContent = API_URL;
elUrl.href = API_URL;

const gayaStatus = {
  loading: 'border-gray-200 bg-[#f3f6f7] text-[#333333]',
  error: 'border-[#d63a3b] bg-[#fff5f5] text-[#9c2829]',
  sukses: 'border-green-600 bg-green-50 text-green-800',
};

function tampilkanStatus(jenis, pesan) {
  elStatus.className = `mb-6 flex items-center gap-3 rounded-lg border-l-4 p-4 text-sm ${gayaStatus[jenis]}`;
  elStatus.innerHTML = '';
  if (jenis === 'loading') {
    const spinner = document.createElement('span');
    spinner.className = 'h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-[#d63a3b] border-t-transparent';
    spinner.setAttribute('aria-hidden', 'true');
    elStatus.append(spinner);
  }
  const teks = document.createElement('span');
  teks.textContent = pesan;
  elStatus.append(teks);
  elStatus.hidden = false;
}

async function muatPost() {
  tombolMuat.disabled = true;
  elKartu.hidden = true;
  tampilkanStatus('loading', `Memuat post #${POST_ID} dari JSONPlaceholder...`);

  try {
    const respons = await fetch(API_URL);
    if (!respons.ok) {
      throw new Error(`Server membalas dengan status ${respons.status}.`);
    }
    const post = await respons.json();
    if (!post || !post.id) {
      throw new Error('Post tidak ditemukan.');
    }

    // textContent dipakai supaya isi dari API tidak dijalankan sebagai HTML
    elId.textContent = post.id;
    elUser.textContent = post.userId;
    elJudul.textContent = post.title;
    elIsi.textContent = post.body;

    elKartu.hidden = false;
    tampilkanStatus('sukses', `Post #${post.id} berhasil dimuat.`);
  } catch (error) {
    tampilkanStatus(
      'error',
      `Gagal memuat post: ${error.message} Periksa koneksi internet lalu tekan "Muat Ulang".`
    );
  } finally {
    tombolMuat.disabled = false;
  }
}

tombolMuat.addEventListener('click', muatPost);
muatPost();
