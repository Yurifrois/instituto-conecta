/* ===== FORMULÁRIO (validação + feedback) ===== */
import { saveFormData, loadFormData, clearFormData } from "./storage.js";
import { showToast, openModal } from "./modal.js";

const patterns = {
  cpf: /^[0-9]{3}\.[0-9]{3}\.[0-9]{3}-[0-9]{2}$/,
  tel: /^\([0-9]{2}\) [0-9]{5}-[0-9]{4}$/,
  cep: /^[0-9]{5}-[0-9]{3}$/
};

function setStatus(msg, ok = true) {
  const out = document.getElementById("status");
  if (!out) return;
  out.textContent = msg;
  out.style.color = ok ? "var(--c-success)" : "var(--c-error)";
}

function validateField(el) {
  if (!el || el.disabled) return true;

  // nativo + padrões extras
  let valid = el.checkValidity();
  if (valid && patterns[el.name]) {
    valid = patterns[el.name].test(el.value.trim());
  }

  // visual (CSS já trata as bordas via :valid/:invalid)
  el.setAttribute("aria-invalid", String(!valid));
  return valid;
}

function validateForm(form) {
  let ok = true;
  [...form.elements].forEach((el) => {
    // ignora botões
    if (["button", "submit", "reset", "fieldset"].includes(el.tagName.toLowerCase())) return;
    if (!validateField(el)) ok = false;
  });
  return ok;
}

// Máscaras simples (progressive enhancement)
function maskCPF(v) {
  return v.replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})/, "$1-$2")
    .replace(/(-\d{2})\d+?$/, "$1");
}
function maskTel(v) {
  v = v.replace(/\D/g, "");
  v = v.replace(/(\d{2})(\d)/, "($1) $2");
  v = v.replace(/(\d{5})(\d{4}).*/, "$1-$2");
  return v;
}
function maskCEP(v) {
  v = v.replace(/\D/g, "");
  v = v.replace(/(\d{5})(\d{3}).*/, "$1-$2");
  return v;
}

function attachMasks(form) {
  const cpf = form.querySelector("#cpf");
  const tel = form.querySelector("#tel");
  const cep = form.querySelector("#cep");
  if (cpf) cpf.addEventListener("input", (e) => (e.target.value = maskCPF(e.target.value)));
  if (tel) tel.addEventListener("input", (e) => (e.target.value = maskTel(e.target.value)));
  if (cep) cep.addEventListener("input", (e) => (e.target.value = maskCEP(e.target.value)));
}

export function initForm(formSelector = "#form-cadastro") {
  const form = document.querySelector(formSelector);
  if (!form) return;

  // carregar dados pré-existentes
  loadFormData(form);
  attachMasks(form);

  // validação em tempo real
  form.addEventListener("input", (e) => validateField(e.target));

  // submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm(form)) {
      setStatus("Corrija os campos destacados.", false);
      return;
    }
    saveFormData(form);
    setStatus("Cadastro enviado com sucesso!");
    showToast("Cadastro recebido!");
    openModal({ title: "Obrigado!", message: "Seu cadastro foi enviado. Em breve entraremos em contato." });
    form.reset();
    clearFormData(); // se preferir manter, remova esta linha
  });

  // reset
  form.addEventListener("reset", () => {
    setTimeout(() => setStatus(""), 50);
  });
}