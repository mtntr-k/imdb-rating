import { more } from "./dom.mjs";
import { addCard } from "./card.mjs";

let allFilms = [];
let renderedCount = 0;

export function setFilms(films) {
    allFilms = Array.isArray(films) ? films : [];
    renderedCount = 0;
}

export function renderNextBatch(count) {
    const nextFilms = allFilms.slice(renderedCount, renderedCount + count);
    for (const film of nextFilms) {
        addCard(film);
    }
    renderedCount += nextFilms.length;

    if (renderedCount >= allFilms.length) {
        const end = document.createElement("p");
        end.id = "end";
        end.textContent = "That is all of them.";
        more.replaceWith(end);
    }
}