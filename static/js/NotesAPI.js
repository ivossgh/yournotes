function getCSRFToken() {
    return document.querySelector('meta[name="csrf-token"]').content;
}

export default class NotesAPI {
    static async getAllNotes(capituloId) {
        const res = await fetch(`/anotacoes/?capitulo=${capituloId}`);
        return await res.json();
    }

    static async saveNote(note) {
        await fetch("/anotacoes/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRFToken": getCSRFToken()
            },
            body: JSON.stringify(note),
        });
    }

    static async deleteNote(id) {
        await fetch(`/anotacoes/${id}/`, {
            method: "DELETE",
            headers: {
                "X-CSRFToken": getCSRFToken()
            }
        });
    }
}
