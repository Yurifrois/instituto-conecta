/* ===== MODAL & TOAST (feedback visual) ===== */
export function showToast(message = "Ação realizada!") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

export function openModal({ title = "Aviso", message = "" } = {}) {
  let backdrop = document.getElementById("modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "modal-backdrop";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title"></h2>
        <p id="modal-message"></p>
        <button class="btn secundario" id="modal-close">Fechar</button>
      </div>`;
    document.body.appendChild(backdrop);
  }
  backdrop.setAttribute("aria-hidden", "false");
  backdrop.querySelector("#modal-title").textContent = title;
  backdrop.querySelector("#modal-message").textContent = message;
  backdrop.querySelector("#modal-close").onclick = closeModal;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
}

export function closeModal() {
  const backdrop = document.getElementById("modal-backdrop");
  if (backdrop) backdrop.setAttribute("aria-hidden", "true");
}