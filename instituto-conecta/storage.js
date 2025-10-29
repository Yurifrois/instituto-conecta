/* ===== LOCAL STORAGE (salvar / carregar) ===== */
const KEY = "instituto-conecta:cadastro";

export function saveFormData(form) {
  if (!form) return;
  const data = Object.fromEntries(new FormData(form).entries());
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function loadFormData(form) {
  if (!form) return;
  const raw = localStorage.getItem(KEY);
  if (!raw) return;
  const data = JSON.parse(raw);
  Object.keys(data).forEach((k) => {
    const el = form.elements[k];
    if (!el) return;
    if (el.type === "checkbox" || el.type === "radio") {
      el.checked = !!data[k];
    } else {
      el.value = data[k];
    }
  });
}

export function clearFormData() {
  localStorage.removeItem(KEY);
}

export function hasPreviousSubmission() {
  return Boolean(localStorage.getItem(KEY));
}