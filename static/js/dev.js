
const form = document.getElementById("form-devocional");
const msg = document.getElementById("devocional-msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const livro = document.getElementById("livro").value;

  const response = await fetch("/devocionais/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": getCSRFToken()
    },
    body: JSON.stringify({
      livro: livro
    })
  });

  if (response.ok) {
    msg.innerText = "Devocional criado com sucesso 🙌";
    msg.style.color = "green";
    form.reset();

    // opcional: redirecionar para a lista
    // window.location.href = "/devocionais/";
  } else {
    msg.innerText = "Erro ao criar devocional ❌";
    msg.style.color = "red";
  }
});

// CSRF Django
function getCSRFToken() {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith("csrftoken"))
    ?.split("=")[1];
}

