import { getGame, updateGame } from "./api.js";
import { createMenu } from "./menu.js";

// Skapa den gemensamma navigeringen.
createMenu();

// Hämta formuläret och dess fält.
const form = document.querySelector("#edit-form");

const titleInput = document.querySelector("#title");
const genreInput = document.querySelector("#genre");
const platformInput = document.querySelector("#platform");
const ratingInput = document.querySelector("#rating");
const favoriteInput = document.querySelector("#favorite");

// Läs spelets ID från URL:en.
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function loadGame() {
    try {
        // Hämta det befintliga spelet från API:et.
        const game = await getGame(id);

        // Fyll formuläret med spelets nuvarande värden.
        titleInput.value = game.title;
        genreInput.value = game.genre;
        platformInput.value = game.platform;
        ratingInput.value = game.rating;
        favoriteInput.checked = game.favorite;

    } catch (error) {
        // Visa fel om spelet inte kunde hämtas.
        console.error(error);
        alert("Kunde inte hämta spelet.");
    }
}

form.addEventListener("submit", async (event) => {
    // Hindra sidan från att laddas om.
    event.preventDefault();

    // Skapa ett objekt med de nya värdena.
    const updatedGame = {
        title: titleInput.value,
        genre: genreInput.value,
        platform: platformInput.value,
        rating: Number(ratingInput.value),
        favorite: favoriteInput.checked
    };

    try {
        // Spara ändringarna via API:et.
        await updateGame(id, updatedGame);

        alert("Spelet har uppdaterats!");

        // Gå tillbaka till spelets detaljsida.
        window.location.href = `game.html?id=${id}`;

    } catch (error) {
        // Visa fel om uppdateringen misslyckades.
        console.error(error);
        alert("Kunde inte uppdatera spelet.");
    }
});

// Ladda spelets värden när sidan startar.
loadGame();