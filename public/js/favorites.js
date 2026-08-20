import { getGames } from "./api.js";
import { createMenu } from "./menu.js";
import { Game } from "./gameModel.js";

// Skapa den gemensamma navigeringen.
createMenu();

// Behållare där favoritkorten ska placeras.
const favoriteList = document.querySelector("#favorite-list");

async function loadFavorites() {
    try {
        // Hämta alla spel och välj bara favoriterna.
        const games = await getGames();

        const favoriteGames = games.filter(
            game => game.favorite === true
        );

        if (favoriteGames.length === 0) {
            // Visa ett meddelande om listan är tom.
            favoriteList.innerHTML =
                "<p>Du har inga favoritspel ännu.</p>";
            return;
        }

        favoriteGames.forEach(gameData => {
            // Gör om API-datan till ett Game-objekt.
            const game = new Game(
                gameData.id,
                gameData.title,
                gameData.genre,
                gameData.platform,
                gameData.rating,
                gameData.favorite
            );

            // Skapa och visa ett kort för spelet.
            const card = game.createCard();

            favoriteList.appendChild(card);
        });

    } catch (error) {
        // Visa fel om favoriterna inte kunde hämtas.
        favoriteList.innerHTML =
            "<p>Kunde inte hämta favoriter.</p>";

        console.error(error);
    }
}

// Ladda favoritspelen när sidan öppnas.
loadFavorites();