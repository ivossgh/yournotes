// ========================
// EDITOR JAVASCRIPT COMPLETO COM AUTOSAVE
// ========================

// 1. DECLARAÇÃO DO ESTADO GLOBAL
let editorState = [];

// Seleciona os elementos do editor e do menu de comandos
const editor = document.getElementById('editor');
const commandMenu = document.getElementById('command-menu');
let activeBlockForMenu = null;

// Pega o ID da anotação do dataset
const anotacaoId = editor.dataset.anotacaoId;

// Timer para autosave
let autosaveTimer = null;

// ========================
// FUNÇÕES AUXILIARES
// ========================

// Insere quebra de linha
function insertlineBreakAtCursor(block){
    const selecao = window.getSelection();
    if(selecao.rangeCount > 0){
        const range = selecao.getRangeAt(0);
        const br = document.createElement("br");
        range.insertNode(br);
        range.setStartAfter(br);
        range.setEndAfter(br);
        selecao.removeAllRanges();
        selecao.addRange(range);
    }
}

// Cria um bloco no estado
function addBlock(type = "paragraph", content = "") {
  const block = {
    id: crypto.randomUUID(),
    type,
    content
  };
  editorState.push(block);
  return block;
}

// Renderiza bloco no DOM
function renderBlock(blockData) {
  const el = document.createElement("div");
  el.className = "block";
  el.dataset.id = blockData.id;
  el.dataset.type = blockData.type;
  el.contentEditable = "true";
  el.innerHTML = blockData.content;
  return el;
}

// Cria bloco após o atual
function createBlockAfter(block) {
  const blockData = addBlock();
  const newBlock = renderBlock(blockData);
  editor.insertBefore(newBlock, block.nextSibling);
  newBlock.focus();
}

// Trata backspace
function handleBackspace(event, block){
    const selection = window.getSelection();
    const isAtStart = selection.anchorOffset === 0;

    if(block.textContent ==="" && editor.children.length > 1){
        event.preventDefault();
        const prev = block.previousElementSibling;
        editorState = editorState.filter(b => b.id !== block.dataset.id);
        block.remove();
        if (prev) placeCursorAtEnd(prev);
        return; 
    }

    if(isAtStart){
        const prev = block.previousElementSibling;
        if(!prev || prev.tagName ==="HR") return;
        event.preventDefault();
        const oldLength = prev.textContent.length;
        const currentContent = block.innerHTML;
        editorState = editorState.filter(b => b.id !== block.dataset.id);
        block.remove();
        prev.innerHTML += currentContent;
        const stateBlock = editorState.find(b => b.id === prev.dataset.id);
        if (stateBlock) stateBlock.content = prev.innerHTML;
        placeCursorAtSpecificPoint(prev, oldLength);
    }
}

// Posiciona cursor no final
function placeCursorAtEnd(element){
    const range = document.createRange();
    const selecao = document.getSelection();
    range.selectNodeContents(element);
    range.collapse(false);
    selecao.removeAllRanges();
    selecao.addRange(range);
    element.focus();
}

// Posiciona cursor em ponto específico
function placeCursorAtSpecificPoint(element, position){
    const range = document.createRange();
    const selecao = window.getSelection();
    if(element.childNodes.length === 0){
        element.appendChild(document.createTextNode(""));
    }
    const textNode = element.childNodes[0];
    const finalPosition = Math.min(position, textNode.length || 0);
    try {
        range.setStart(textNode, finalPosition);
        range.setEnd(textNode, finalPosition);
        selecao.removeAllRanges();
        selecao.addRange(range);
    } catch (e) {
        console.warn("Erro ao posicionar cursor:", e);
    }
    element.focus();
}

// Navegação com setas
function navigateUp(event, block){
    const selecao = window.getSelection();
    if(selecao.anchorOffset !== 0) return;
    const prev = block.previousElementSibling;
    if(prev && prev.classList.contains("block")){
        event.preventDefault();
        placeCursorAtEnd(prev);
    }
}
function navigateDown(event, block){
    const selecao = window.getSelection();
    if(selecao.anchorOffset !== block.textContent.length) return;
    const next = block.nextElementSibling;
    if(next && next.classList.contains("block")){
        event.preventDefault();
        next.focus();
    }
}

// ========================
// SET BLOCK TYPE
// ========================
function setBlockType(block, type){
    let newElement;
    switch(type){
        case "heading-1": newElement = document.createElement("h1"); break;
        case "heading-2": newElement = document.createElement("h2"); break;
        case "list":
            newElement = document.createElement("ul");
            const li = document.createElement("li");
            li.textContent = '';
            newElement.appendChild(li);
            break;
        case "quote": newElement = document.createElement("blockquote"); break;
        case "code":
            newElement = document.createElement("pre");
            newElement.style.background = "#7e7a7a";
            newElement.style.padding = "10px";
            newElement.style.borderRadius = "5px";
            break;
        case "divider":
            newElement = document.createElement("hr");
            newElement.contentEditable = "false";
            break;
        default:
            newElement = document.createElement("div");
    }

    const stateBlock = editorState.find(b => b.id === block.dataset.id);
    if (stateBlock) stateBlock.type = type;

    newElement.className = "block";
    newElement.dataset.id = block.dataset.id;
    newElement.dataset.type = type;
    if(type !== "divider") newElement.contentEditable = "true";

    block.replaceWith(newElement);

    if(type !== "divider") {
        newElement.focus();
    } else {
        createBlockAfter(newElement);
    }
}

// ========================
// COMMAND MENU
// ========================
function showCommandMenu(block){
    const rect = block.getBoundingClientRect();
    commandMenu.style.top = `${rect.bottom + window.scrollY}px`;
    commandMenu.style.left = `${rect.left}px`;
    commandMenu.hidden = false;
}
commandMenu.addEventListener("click", (event) =>{
    const item = event.target.closest("[data-command]");
    if(!item || !activeBlockForMenu) return;
    const command = item.dataset.command;
    activeBlockForMenu.textContent = ""; 
    setBlockType(activeBlockForMenu, command);
    commandMenu.hidden = true;
});

// Fecha menu ao clicar fora
document.addEventListener("mousedown", (event) =>{
    if (!commandMenu.contains(event.target)){
        commandMenu.hidden = true;
    }
});

// ========================
// EVENTOS DE TECLADO
// ========================
editor.addEventListener("keydown", (event) =>{
    const currentBlock = document.activeElement;
    if (!currentBlock || !currentBlock.classList.contains("block")) return;

    if (event.key ==="Enter" && event.shiftKey){
        const selecao= window.getSelection();
        const anchorNode = selecao.anchorNode;
        if(anchorNode && (anchorNode.parentElement.tagName ==="LI" || anchorNode.tagName ==="LI")){
            return;
        }
        event.preventDefault();
        insertlineBreakAtCursor();
        commandMenu.hidden = true;
        return;
    }

    if(event.key ==="Enter"){
        event.preventDefault();
        createBlockAfter(currentBlock);
        commandMenu.hidden = true;
    }

    if(event.key ==="Tab"){
        event.preventDefault();
        const selecao = window.getSelection();
        const range = selecao.getRangeAt(0);
        const tabNode = document.createTextNode("\u00a0\u00a0\u00a0\u00a0");
        range.insertNode(tabNode);
        range.setStartAfter(tabNode);
        range.setEndAfter(tabNode);
        selecao.removeAllRanges();
        selecao.addRange(range);
    }

    if (event.key ==="Backspace"){
        handleBackspace(event, currentBlock)
    }

    if(event.key ==="ArrowUp"){
        navigateUp(event, currentBlock)
    }

    if(event.key ==="ArrowDown"){
        navigateDown(event, currentBlock)
    }
});

// Detecta quando o usuário digita "." para abrir o menu
editor.addEventListener("input", (event) => {
    const currentBlock = event.target;
    
    if (!currentBlock || !currentBlock.classList.contains("block")) return;

    // Se o conteúdo do bloco for exatamente ".", abre o menu
    if (currentBlock.textContent.trim() === ".") {
        activeBlockForMenu = currentBlock; // Define qual bloco receberá o comando
        showCommandMenu(currentBlock);
    } else {
        commandMenu.hidden = true;
    }
});



// ========================
// CONTROLE DE TEMA
// ========================
const themeToggle = document.getElementById("theme-toggle");
if (themeToggle) {
  if (localStorage.getItem("theme") === "light") document.body.classList.add("light-mode");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    localStorage.setItem("theme", document.body.classList.contains("light-mode") ? "light" : "dark");
  });
}

// ========================
// INICIALIZAÇÃO
// ========================
if(editor.children.length === 0) {
    const initialData = addBlock();
    editor.appendChild(renderBlock(initialData));
}


// SALVAR sorr
const btn = document.getElementById("btn-salvar-comentario");
const textarea = document.getElementById("comentario-text");

btn.addEventListener("click", () => {
    fetch("{% url 'criar_anotacao' devocional.id capitulo.id %}", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": "{{ csrf_token }}"
        },
        body: JSON.stringify({
            title: "Comentário",
            notas: [
                {
                    type: "paragraph",
                    text: textarea.value
                }
            ]
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Salvo:", data);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const btnSalvar = document.getElementById('btn-salvar');
    const editor = document.getElementById('editor');

    if (!btnSalvar || !editor) return;

    btnSalvar.addEventListener('click', async () => {
        // 1. LER OS DADOS DIRETAMENTE DO ELEMENTO #EDITOR
        // Usamos getAttribute para evitar problemas de cache do dataset
        const devocionalId = editor.getAttribute('data-devocional-id');
        const capituloId = editor.getAttribute('data-capitulo-id');
        const anotacaoId = editor.getAttribute('data-anotacao-id') || null;

        console.log("IDs capturados:", { devocionalId, capituloId, anotacaoId });

        // Validação básica para não enviar "undefined"
        if (!devocionalId || devocionalId === "undefined") {
            alert('Erro: ID do Devocional não encontrado no HTML.');
            return;
        }

        // 2. MONTAGEM DOS BLOCOS
        const blocos = Array.from(editor.querySelectorAll('.block')).map(bloco => ({
            type: bloco.dataset.type || 'paragraph',
            content: bloco.innerHTML.trim()
        }));

        const title = editor.querySelector('.block')?.innerText.substring(0, 50).trim() || 'Nova Anotação';

        // 3. PAYLOAD (O campo "id" deve bater com o data.get("id") da view)
        const payload = {
            id: anotacaoId,
            devocional_id: devocionalId,
            capitulo_id: capituloId,
            title: title,
            notas: blocos
        };

        // 4. URL FIXA (Igual ao que está no seu urls.py)
        // Não use crases com variáveis aqui, use a string direta
        const url = '/anotacoes/salvar/'; 

        const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': csrfToken
                },
                body: JSON.stringify(payload)
            });

            // Se der 404 ou 500, o response.ok será false
            if (!response.ok) {
                const errorHtml = await response.text();
                console.error('Servidor retornou erro:', errorHtml);
                alert(`Erro no servidor (${response.status}). Verifique o console.`);
                return;
            }

            const result = await response.json();

            if (result.success) {
                // ✅ ATUALIZA O ID PARA EVITAR DUPLICAÇÃO NO PRÓXIMO CLIQUE
                editor.setAttribute('data-anotacao-id', result.id);
                alert('Salvo com sucesso!');
            } else {
                alert('Erro: ' + (result.error || 'Erro desconhecido'));
            }

        } catch (error) {
            console.error('Erro na requisição:', error);
            alert('Erro de conexão. Verifique se a URL /anotacoes/salvar/ está correta.');
        }
    });
});






