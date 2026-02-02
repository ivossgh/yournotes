
const form = document.getElementById("form-capitulo");
const msg = document.getElementById("capitulo-msg");

const devocionalId = document
  .getElementById("devocional")
  .dataset.devocionalId;

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const ordem = document.getElementById("ordem").value;

  const response = await fetch(
    `/devocionais/${devocionalId}/capitulos/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": getCSRFToken(),
      },
      body: JSON.stringify({
        titulo: titulo,
        ordem: ordem
      })
    }
  );

  if (response.ok) {
    msg.innerText = "Capítulo criado com sucesso ✅";
    form.reset();
    // aqui você pode recarregar a lista de capítulos
  } else {
    msg.innerText = "Erro ao criar capítulo ❌";
  }
});

// Função CSRF padrão Django
function getCSRFToken() {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith("csrftoken"))
    ?.split("=")[1];
}

