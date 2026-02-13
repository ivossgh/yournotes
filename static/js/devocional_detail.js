// ================= UTIL =================
function getCSRFToken() {
    return document.querySelector('[name=csrfmiddlewaretoken]').value;
}

// ================= STATE =================
const app = document.getElementById('devocionalApp');
const devocionalId = app.dataset.devocionalId;

// ================= RENDER =================
function renderCapitulo(capitulo) {
    const container = document.querySelector('.capitulos-container');

    const section = document.createElement('section');
    section.classList.add('capitulo-section');
    section.dataset.capituloId = capitulo.id;

    section.innerHTML = `
        <header class="capitulo-header">
            <h2>${capitulo.titulo}</h2>

            <a href="/editor/${capitulo.id}/" class="btn-primary">
                + Nova Anotação
            </a>
        </header>

        <p class="empty-state">Nenhuma anotação ainda.</p>
    `;

    container.appendChild(section);
}

// ================= SAVE CAPÍTULO =================
function saveCapitulo(event) {
    event.preventDefault();

    const tituloInput = document.getElementById('capituloTitulo');
    const titulo = tituloInput.value.trim();

    if (!titulo) return;

    const formData = new FormData();
    formData.append('titulo', titulo);

    fetch(`/api/devocionais/${devocionalId}/capitulos/create/`, {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCSRFToken()
        },
        body: formData
    })
        .then(res => {
            if (!res.ok) {
                throw new Error('Erro ao criar capítulo');
            }
            return res.json();
        })
        .then(data => {
            renderCapitulo(data);
            tituloInput.value = '';
            closeCapituloDialog();
        })
        .catch(err => {
            console.error(err);
            alert('Erro ao criar capítulo');
        });
}

// ================= DIALOG =================
function openCapituloDialog() {
    document.getElementById('capituloDialog').showModal();
}

function closeCapituloDialog() {
    document.getElementById('capituloDialog').close();
}

// expõe para o HTML
window.openCapituloDialog = openCapituloDialog;
window.closeCapituloDialog = closeCapituloDialog;

// ================= INIT =================
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnAddCapitulo');
    const form = document.getElementById('capituloForm');
    const dialog = document.getElementById('capituloDialog');

    btn.addEventListener('click', openCapituloDialog);
    form.addEventListener('submit', saveCapitulo);

    dialog.addEventListener('click', e => {
        if (e.target === dialog) closeCapituloDialog();
    });
});
