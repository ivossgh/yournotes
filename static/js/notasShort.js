
//  UTIL 
function getCSRFToken() {
    return document.querySelector('[name=csrfmiddlewaretoken]').value;
}

//  STATE 
let notes = [];

//  DOM RENDER 
function renderNota(nota) {
    const notesList = document.getElementById('notesList');

    const noteEl = document.createElement('article');
    noteEl.classList.add('note');
    noteEl.dataset.id = nota.id;

    noteEl.innerHTML = `
        <h4 class="note-title">${nota.title}</h4>
        <p class="note-content">${nota.content}</p>
        <small class="note-date">${nota.created_at || ""}</small>
        <div class="notes-actions">
            <button class="edit-btn" onclick="openNoteDialog('${nota.id}')" title="Editar Nota">
                <i class="fa-solid fa-pen"></i>
            </button>
            <button class="delete-btn" onclick="openNoteDialog('${nota.id}')" title="Editar Nota">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;

    // nota mais recente no topo
    notesList.prepend(noteEl);
}

//  LOAD NOTAS (GET) 
function loadNotas() {
    fetch('/api/notas/')
        .then(res => res.json())
        .then(data => {
            notes = data;

            const notesList = document.getElementById('notesList');
            notesList.innerHTML = "";

            data.forEach(nota => {
                renderNota(nota);
            });
        })
        .catch(err => console.error(err));
}

// Recebemos o id da nota que deseja deletar
function deletarNota(notaId) {

    // Com a url vamos atrás desse id, pense como a url de uma anotacao do seu app
    fetch(`/api/notas/${notaId}/delete/`, {

        // Metodo delete
        method: 'DELETE',

        // Django exige token CSRF para segurança, pega o token do formulário Sem 
        // isso o Django bloqueia a requisição
        headers: {
            'X-CSRFToken': getCSRFToken()
        }
    })
    // .then() executa quando o servidor responde. res é o objeto Response do fetch
    .then(res => {
    //    res.ok é true se status HTTP for 200–299 Se não for sucesso: Você lança 
    // um erro manualmente Isso faz cair no .catch()
        if (!res.ok) {
            throw new Error("Erro ao deletar nota");
        }

        // remove do DOM
        const noteEl = document.querySelector(`[data-id='${notaId}']`);
        if (noteEl) {
            noteEl.remove();
        }

        // atualiza estado local
        notes = notes.filter(n => n.id != notaId);
    })
    .catch(err => console.error(err));
}


//  SAVE NOTA (POST) 
function saveNota(event) {
    event.preventDefault();

    const titleInput = document.getElementById('noteTitle');
    const contentInput = document.getElementById('noteContent');

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);

    fetch('/api/notas/create/', {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCSRFToken()
        },
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            renderNota(data);

            titleInput.value = "";
            contentInput.value = "";

            closeNoteDialog();
        })
        .catch(err => console.error(err));
}

//  DIALOG 
function openNoteDialog() {
    const dialog = document.getElementById('noteDialog');
    const titleInput = document.getElementById('noteTitle');

    dialog.showModal();
    titleInput.focus();
}

function closeNoteDialog() {
    document.getElementById('noteDialog').close();
}

// expõe para o HTML (caso use onclick)
window.openNoteDialog = openNoteDialog;
window.closeNoteDialog = closeNoteDialog;

//  INIT 
document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('noteDialog');
    const form = document.getElementById('noteForm');
    const btnAddNota = document.getElementById('btnAddNota');

    // abrir modal
    btnAddNota.addEventListener('click', openNoteDialog);

    // submit form
    form.addEventListener('submit', saveNota);

    // clicar fora fecha
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            closeNoteDialog();
        }
    });

    loadNotas()
});
