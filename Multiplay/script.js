// FUNÇÃO DE BUSCA (funciona em TODAS as páginas)
function buscar() {
  const input = document.getElementById("busca");
  if (!input) return;

  const filtro = input.value.toLowerCase();
  const itens = document.querySelectorAll(".item");

  itens.forEach(item => {
    const nome = item.getAttribute("data-nome");

    if (!nome) return;

    if (nome.toLowerCase().includes(filtro)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// EVITA ERRO EM PÁGINAS SEM BUSCA
document.addEventListener("DOMContentLoaded", () => {
  const inputBusca = document.getElementById("busca");
  if (inputBusca) {
    inputBusca.addEventListener("keyup", buscar);
  }
});