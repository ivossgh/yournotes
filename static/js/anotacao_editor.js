// ================= ELEMENTOS =================
const editor = document.querySelector(".notes__body");
const toolbar = document.querySelector(".btn-toolbar");
const fontSelector = document.getElementById("fontSelector");

const app = document.getElementById("app");
const capituloId = app.dataset.capituloId;
const devocionalId = app.dataset.devocionalId;
let anotacaoId = app.dataset.anotacaoId;

const titleInput = document.querySelector(".notes__title");
const saveBtn = document.querySelector(".notes__save-btn");
const statusEl = document.getElementById("notesStatus");

// ================= CSRF =================
function getCSRFToken() {
    return document.querySelector('meta[name="csrf-token"]').content;
}

// ================= STATUS =================
function setStatus(type, text) {
    statusEl.textContent = text;
    statusEl.className = `notes__status ${type}`;
}

// ================= TOOLBAR COMMAND =================
function formatDoc(command, value = null) {
    editor.focus();
    document.execCommand("styleWithCSS", false, true);
    document.execCommand(command, false, value);
}

// Delegação de eventos dos botões
document.querySelectorAll(".btn-toolbar button").forEach(button => {
    button.addEventListener("click", () => {
        const command = button.dataset.command;
        formatDoc(command);
    });
});

// ================= SALVAR SELEÇÃO =================
let savedRange = null;

document.addEventListener("selectionchange", () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (editor.contains(range.commonAncestorContainer)) {
        savedRange = range;
    }
});

// ================= FONT SELECTOR =================
fontSelector.addEventListener("change", function () {
    const font = this.value;
    if (!font || !savedRange) return;

    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(savedRange);

    editor.focus();
    document.execCommand("styleWithCSS", false, true);
    document.execCommand("fontName", false, font);

    this.value = "";
});

// ================= TOOLBAR FLOAT (APARECE NA SELEÇÃO) =================
document.addEventListener("mouseup", () => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);

    if (
        selection.toString().length > 0 &&
        editor.contains(range.commonAncestorContainer)
    ) {
        const rect = range.getBoundingClientRect();

        toolbar.style.position = "absolute";
        toolbar.style.display = "flex";
        toolbar.style.top = `${window.scrollY + rect.top - 60}px`;
        toolbar.style.left = `${window.scrollX + rect.left + rect.width / 2 - toolbar.offsetWidth / 2}px`;
    } else {
        toolbar.style.display = "none";
    }
});
// Funcao de codigo
const insertCodeBtn = document.getElementById("insertCodeBtn");

insertCodeBtn.addEventListener("click", () => {
    editor.focus();

    const selection = window.getSelection();
    const range = selection.getRangeAt(0);

    const codeBlock = document.createElement("pre");
    codeBlock.classList.add("code-block");

    const code = document.createElement("code");
    code.contentEditable = "true";
    code.innerHTML = "Cole seu código aqui...";

    codeBlock.appendChild(code);

    range.insertNode(codeBlock);

    // mover cursor para dentro do bloco
    const newRange = document.createRange();
    newRange.selectNodeContents(code);
    newRange.collapse(false);

    selection.removeAllRanges();
    selection.addRange(newRange);
});


// ================= LOAD =================
async function loadAnotacao() {
    if (!anotacaoId) return;

    try {
        const res = await fetch(`/anotacoes/?capitulo=${capituloId}`);
        const notas = await res.json();

        const anotacao = notas.find(n => n.id == anotacaoId);
        if (!anotacao) return;

        titleInput.value = anotacao.title || "";
        editor.innerHTML = anotacao.body || "";
    } catch (err) {
        console.error("Erro ao carregar anotação:", err);
    }
}

// ================= SAVE =================
async function saveNote() {
    try {
        setStatus("saving", "Salvando...");

        const payload = {
            id: anotacaoId || null,
            title: titleInput.value,
            body: editor.innerHTML,
            capitulo_id: capituloId,
            devocional_id: devocionalId
        };

        const res = await fetch("/anotacoes/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": getCSRFToken()
            },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        anotacaoId = data.id;

        setStatus("saved", "Salvo");
    } catch (err) {
        console.error(err);
        setStatus("error", "Erro ao salvar");
    }
}

// ================= AUTO SAVE =================
let saveTimeout;

function triggerAutoSave() {
    setStatus("editing", "Editando...");
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(saveNote, 1200);
}

// ================= TAB KEY =================
document.addEventListener("keydown", function(event) {
    if (event.key === "Tab" && editor.contains(document.activeElement)) {
        event.preventDefault();
        document.execCommand("insertHTML", false, "&emsp;&emsp;");
    }
});

// ================= INIT =================
saveBtn.addEventListener("click", saveNote);
titleInput.addEventListener("input", triggerAutoSave);
editor.addEventListener("input", triggerAutoSave);

loadAnotacao();
