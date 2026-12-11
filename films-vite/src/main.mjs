import { fetchFilms } from "./api.mjs";
import { status, more } from "./dom.mjs";
import { setFilms, renderNextBatch } from "./list.mjs";

async function loadPage() {
    more.disabled = true;
    status.textContent = "Loading...";
    status.className = "";
    status.hidden = false;

    try {
        const films = await fetchFilms();
        setFilms(films);
       
        status.hidden = true;
        renderNextBatch(6);
        more.disabled = false;
    } catch (error) {
        status.textContent = `Could not load the films: ${error.message}`;
        status.className = "error";
    }
}

more.addEventListener("click", () => {
    renderNextBatch(6);
});

loadPage();