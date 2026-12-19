const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw6NOOyIhaaQe4__RsS7y1fMa6SEXcJNNJ-60vY6lMTCvEl4PxJr5C6RuXC7s0rohCW/exec";

function kirimForm(formId, statusId) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const tombol = form.querySelector('button[type="submit"]');
    const teksAwal = tombol.textContent;
    tombol.disabled = true;
    tombol.textContent = "Mengirim...";

    fetch(SCRIPT_URL, { method: "POST", body: new FormData(form) })
      .then(function (res) {
        if (!res.ok) throw new Error("Gagal");
        status.innerHTML = '<div class="alert alert-success">Pesanan berhasil dikirim. Terima kasih!</div>';
        form.reset();
      })
      .catch(function () {
        status.innerHTML = '<div class="alert alert-danger">Terjadi kesalahan, silakan coba lagi.</div>';
      })
      .finally(function () {
        tombol.disabled = false;
        tombol.textContent = teksAwal;
      });
  });
}

kirimForm("formAcara", "statusAcara");
kirimForm("formOnline", "statusOnline");
