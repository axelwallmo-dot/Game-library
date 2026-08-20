export function createMenu() {
    // Hämta sidhuvudet där menyn ska placeras.
    const header = document.querySelector("header");

    // Skapa navigeringens nav-element.
    const nav = document.createElement("nav");

    // Lägg in länkar till projektets sidor.
    nav.innerHTML = `
        <a href="index.html">Hem</a>
        <a href="all-games.html">Alla spel</a>
        <a href="add-game.html">Lägg till spel</a>
        <a href="favorites.html">Favoriter</a>
        <a href="genres.html">Genrer</a>
        <a href="about.html">Om</a>
    `;

    // Lägg navigeringen i sidhuvudet.
    header.appendChild(nav);
}