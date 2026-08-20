import { getGames } from "./api.js";
import { createMenu } from "./menu.js";

// Skapa den gemensamma navigeringen.
createMenu();

// Behållare för genresektionerna.
const genreList = document.querySelector("#genre-list");

async function loadGenres() {
    try {
        // Hämta alla spel och skapa en lista med unika genrer.
        const games = await getGames();

        const genres = [...new Set(games.map(game => game.genre))];

        genres.forEach(genre => {
            // Välj spelen som hör till den aktuella genren.
            const gamesInGenre = games.filter(game => game.genre === genre);

            // Skapa en sektion och ett spelrutnät för genren.
            const section = document.createElement("section");
            section.className = "genre-section";

            section.innerHTML = `
                <h3>${genre}</h3>

                <div class="genre-games">
                    ${gamesInGenre.map(game => `
                        <article class="game-card">
                            <h4>${game.title}</h4>
                            <p><strong>Plattform:</strong> ${game.platform}</p>
                            <p>⭐ ${game.rating}/10</p>
                            <a href="game.html?id=${game.id}">Visa spel</a>
                        </article>
                    `).join("")}
                </div>
            `;

            genreList.appendChild(section);
        });

    } catch (error) {
        // Visa fel om genrerna inte kunde hämtas.
        genreList.innerHTML = "<p>Kunde inte hämta genrer.</p>";
        console.error(error);
    }
}

// Ladda genrerna när sidan startar.
loadGenres();