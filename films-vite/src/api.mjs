const API_URL = "./public/films.json";

export async function fetchFilms(url = API_URL) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`status ${response.status}`);
    }

    const body = await response.json();
    return Array.isArray(body.data) ? body.data : [];
}