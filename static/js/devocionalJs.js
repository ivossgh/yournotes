// ================= UTIL =================
function getCSRFToken() {
    const tokenInput = document.querySelector('[name=csrfmiddlewaretoken]');
    return tokenInput ? tokenInput.value : '';
}

// ================= DOM READY =================
document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('devocionalDialog');
    const form = document.getElementById('devocionalForm');
    const livroInput = document.getElementById('devocionalLivro');
    const btnAddDevocional = document.getElementById('btnAddDevocional');

    if (!dialog || !form || !btnAddDevocional) return;

    // 🔥 ABRIR caixinha de criar nota
    btnAddDevocional.addEventListener('click', () => {
        // Mostar
        dialog.showModal();
        // Foca o cursor
        livroInput.focus();
    });

    // 🔥 FECHAR a caixinha
    dialog.addEventListener('click', (event) => {
        // Ao clicar fora do caixinha, fechamos a caixinha
        if (event.target === dialog) {
            dialog.close();
        }
    });

    // SUBMIT
    form.addEventListener('submit', saveDevocional);

    // LOAD
    loadDevocionais();
});

// ================= SAVE =================
function saveDevocional(event) {
    event.preventDefault();

    const livroInput = document.getElementById('devocionalLivro');
    const livro = livroInput.value.trim();
    if (!livro) return;

    const formData = new FormData();
    formData.append('livro', livro);

    fetch('/api/devocionais/create/', {
        method: 'POST',
        headers: {
            'X-CSRFToken': getCSRFToken()
        },
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        renderDevocional(data);
        livroInput.value = '';
        document.getElementById('devocionalDialog').close();
    })
    .catch(err => console.error(err));
}

// ================= RENDER =================
function renderDevocional(devocional) {
    const grid = document.querySelector('.devocionais-grid');
    if (!grid) return;

    const el = document.createElement('a');
    el.classList.add('devocional-card');
    el.href = `/devocionais/${devocional.id}/`;

    el.innerHTML = `
        <div class="card-title">${devocional.livro}</div>
        <div class="card-meta">
            Criado em: ${devocional.date_add || ""}
        </div>
    `;

    grid.prepend(el);
}



// ================= LOAD =================
function loadDevocionais() {
    fetch('/api/devocionais/')
        .then(res => res.json())
        .then(data => {
            const grid = document.querySelector('.devocionais-grid');
            if (!grid) return;
            grid.innerHTML = '';
            data.forEach(renderDevocional);
        });
}

