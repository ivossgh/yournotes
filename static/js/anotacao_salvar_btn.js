// ================= CSRF =================
function getCSRFToken() {
    return document
        .querySelector('meta[name="csrf-token"]')
        .getAttribute("content");
}

// ================= ELEMENTOS =================
const saveBtn = document.querySelector(".notes__save-btn");
const titleInput = document.querySelector(".notes__title");
const bodyInput = document.querySelector(".notes__body");
const statusEl = document.getElementById("notesStatus");

const app = document.getElementById("app");

// pode ser vazio na criação
let anotacaoId = app.dataset.anotacaoId || null;
const capituloId = app.dataset.capituloId;
const devocionalId = app.dataset.devocionalId;

// ================= STATUS =================
function setStatus(type, text) {
    statusEl.textContent = text;
    statusEl.className = `notes__status ${type}`;
}

// ================= SAVE =================
async function saveNote() {
    try {
        setStatus("saving", "Salvando...");

        const payload = {
            title: titleInput.value,
            notas: bodyInput.value,
            capitulo_id: capituloId,
            devocional_id: devocionalId,
        };

        // se já existe anotação, envia o id
        if (anotacaoId) {
            payload.id = anotacaoId;
        }

        const response = await fetch("/anotacoes/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": getCSRFToken(),
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error("Erro ao salvar");
        }

        const data = await response.json();

        // se acabou de criar, atualiza o id local
        if (!anotacaoId && data.id) {
            anotacaoId = data.id;
            app.dataset.anotacaoId = data.id;
        }

        setStatus("saved", "Salvo");
    } catch (error) {
        console.error(error);
        setStatus("error", "Erro ao salvar");
    }
}

// ================= EVENT =================
saveBtn.addEventListener("click", saveNote);
