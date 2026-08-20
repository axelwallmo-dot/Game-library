import { getGames } from "./api.js";
import { createMenu } from "./menu.js";
import { Game } from "./gameModel.js";

// Skapa navigeringen på startsidan.
createMenu();

// Behållare för startsidans spelkort.
const gameList = document.querySelector("#game-list");

async function loadGames() {
    try {
        // Hämta alla spel från API:et.
        const games = await getGames();

        games.forEach(gameData => {
            // Gör om API-datan till ett Game-objekt.
            const game = new Game(
                gameData.id,
                gameData.title,
                gameData.genre,
                gameData.platform,
                gameData.rating,
                gameData.favorite
            );

            // Skapa kortet och lägg det i listan.
            const card = game.createCard();

            gameList.appendChild(card);
        });

    } catch (error) {
        // Visa fel om spelen inte kunde laddas.
        gameList.innerHTML = "<p>Kunde inte ladda spelen.</p>";
        console.error(error);
    }
}

// Ladda spelen när startsidan öppnas.
loadGames();