import App from "./App.js";

const root = document.getElementById("app");

const capituloId = root.dataset.capituloId;
const devocionalId = root.dataset.devocionalId;

const app = new App(root, {
    capituloId,
    devocionalId
});


