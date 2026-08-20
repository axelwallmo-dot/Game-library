import { getGame, deleteGame } from "./api.js";
import { createMenu } from "./menu.js";

// Skapa den gemensamma navigeringen.
createMenu();

// Behållare för spelets detaljer.
const gameDetails = document.querySelector("#game-details");

async function loadGame() {
    // Läs spelets ID från URL:en.
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        // Avbryt om inget spel valdes.
        gameDetails.innerHTML = "<p>Inget spel valdes.</p>";
        return;
    }

    try {
        // Hämta spelet och visa dess detaljer.
        const game = await getGame(id);

        gameDetails.innerHTML = `
            <article class="game-card">
                <h2>${game.title}</h2>

                <p>
                    <strong>Genre:</strong>
                    ${game.genre}
                </p>

                <p>
                    <strong>Plattform:</strong>
                    ${game.platform}
                </p>

                <p>
                    <strong>Betyg:</strong>
                    ⭐ ${game.rating}/10
                </p>

                <p>
                    <strong>Favorit:</strong>
                    ${game.favorite ? "Ja" : "Nej"}
                </p>

                <a href="edit-game.html?id=${game.id}">
                    Redigera spel
                </a>

                <button id="delete-button">
                    Ta bort spel
                </button>
            </article>
        `;

        // Hitta knappen för att ta bort spelet.
        const deleteButton = document.querySelector("#delete-button");

        deleteButton.addEventListener("click", async () => {
            // Fråga användaren innan spelet tas bort.
            const confirmed = confirm(
                `Är du säker på att du vill ta bort ${game.title}?`
            );

            if (!confirmed) {
                return;
            }

            try {
                // Ta bort spelet och gå tillbaka till listan.
                await deleteGame(game.id);

                alert("Spelet har tagits bort.");

                window.location.href = "all-games.html";

            } catch (error) {
                // Visa fel om borttagningen misslyckades.
                console.error(error);
                alert("Kunde inte ta bort spelet.");
            }
        });

    } catch (error) {
        // Visa fel om spelet inte kunde hämtas.
        gameDetails.innerHTML = "<p>Kunde inte hämta spelet.</p>";
        console.error(error);
    }
}

// Ladda detaljerna när sidan öppnas.
loadGame();