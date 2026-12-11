import { list } from "./dom.mjs";

export function  addCard(film) {
    const card = document.createElement("li");
    card.className = "card";

    const poster = document.createElement("div");
    poster.className = "poster";

    if(film.img && film.img.length > 0) {
        const picture = document.createElement("img");
        picture.src = film.img[0];
        picture.alt = film.name;
        poster.append(picture);
    } else {
        const placeholder = document.createElement("div");
        placeholder.className = "placeholder";
        placeholder.textContent = "No picture";
        poster.append(placeholder);
    }
    
    const top = document.createElement("div");
    top.className = "top";
    top.textContent = film.top;

    const rating = document.createElement("span");
    rating.className = "rating";
    rating.textContent = film.rating;

    const name = document.createElement("h2");
    name.className = "name";
    name.textContent = film.name;

    const genre = document.createElement("p");
    genre.className = "genre";
    genre.textContent = film.genre;

    const description = document.createElement("div");
    description.className = "description";
    description.textContent = film.description || "No description availible.";

    poster.append(top, rating, description)
    card.append(poster, name, genre);
    list.append(card);
}