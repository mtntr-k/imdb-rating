const API_URLS = ["./films.json", "./public/films.json"];

export async function fetchFilms(urls = API_URLS) {
    for (const url of urls) {
        const response = await fetch(url);
        if (response.ok) {
            const body = await response.json();
            return Array.isArray(body.data) ? body.data : [];
        }
        if (response.status !== 404) {
            throw new Error(`status ${response.status}`);
        }
    }

    throw new Error("status 404");
}