import NotesView from "./NotesView.js";
import NotesAPI from "./NotesAPI.js";

export default class App {
    constructor(root, { capituloId, devocionalId }) {
        this.notes = [];
        this.activeNote = null;
        this.capituloId = capituloId;
        this.devocionalId = devocionalId;

        this.view = new NotesView(root, this._handlers());

        // Inicializa a lista de notas
        this._refreshNotes();
    }

    async _refreshNotes() {
        const notes = await NotesAPI.getAllNotes(this.capituloId);

        this._setNotes(notes);

        if (notes.length > 0) {
            this._setActiveNote(notes[0]);
        } else {
            this._setActiveNote(null);
        }
    }

    _setNotes(notes) {
        this.notes = notes;
        this.view.updateNoteList(notes);
        this.view.updateNotePreviewVisibility(notes.length > 0);
    }

    _setActiveNote(note) {
        this.activeNote = note;
        if (note) {
            this.view.updateActiveNote(note);
        } else {
            this.view.updateActiveNote({ title: "", body: "", id: null });
        }
    }

    _handlers() {
        return {
            onNoteSelect: noteId => {
                const selectedNote = this.notes.find(note => note.id == noteId);
                this._setActiveNote(selectedNote);
            },

            onNoteAdd: async () => {
                const newNote = {
                    title: "Novo Título",
                    notas: "Digite aqui...", // atenção: 'notas', não 'body'
                    capitulo_id: this.capituloId, // <--- campo correto
                    devocional_id: this.devocionalId // <--- campo correto
                };

                await NotesAPI.saveNote(newNote);
                await this._refreshNotes();
            },

            onNoteEdit: async (title, body) => {
                if (!this.activeNote) return;

                const payload = {
                    id: this.activeNote.id,
                    title,
                    notas: body, // <--- campo correto
                    capitulo_id: this.capituloId,
                    devocional_id: this.devocionalId
                };

                await NotesAPI.saveNote(payload);
                await this._refreshNotes();
            },

            onNoteDelete: async noteId => {
                await NotesAPI.deleteNote(noteId);
                await this._refreshNotes();
            },
        };
    }
}
