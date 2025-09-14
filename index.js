function openModal(url) {
  const modal = document.getElementById("modal");
  const frame = document.getElementById("modalFrame");
  const modalBody = document.getElementById("modalBody");

  // Reset isi modal
  frame.style.display = "none";
  modalBody.innerHTML = "";

  // Cek apakah url bisa dibuka di iframe
  if (url.startsWith("mailto:") || url.startsWith("https://wa.me")) {
    modalBody.innerHTML = `
      <div style="color:white; padding:20px; text-align:center; width:100%">
        <h2>Buka Link</h2>
        <p>Link ini akan membuka aplikasi eksternal:</p>
        <a href="${url}" target="_blank" style="
          display:inline-block;
          margin-top:15px;
          padding:10px 18px;
          background:#a855f7;
          border-radius:8px;
          color:white;
          text-decoration:none;
          font-weight:600;">
          Buka Sekarang
        </a>
      </div>
    `;
  } else {
    modalBody.innerHTML = `<iframe id="modalFrame" src="${url}" frameborder="0"></iframe>`;
  }

  modal.style.display = "flex";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.getElementById("modalBody").innerHTML = "";
}