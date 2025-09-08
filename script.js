lightbox.option({
  resizeDuration: 200,
  wrapAround: true,
  disableScrolling: true,
});

const urlParams = new URLSearchParams(window.location.search);
const namaTamu = urlParams.get('to');

// Cek apakah parameter 'to' ada di URL
if (namaTamu) {
  // Ambil elemen HTML yang ingin diubah
  const namaElement = document.getElementById('nama_tamu');

  // Jika elemen ditemukan
  if (namaElement) {
    namaElement.innerText = namaTamu;
  }
}
