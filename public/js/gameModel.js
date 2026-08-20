// Modell som beskriver ett spel.
export class Game {
    constructor(id, title, genre, platform, rating, favorite) {
    // Spara spelets egenskaper.
        this.id = id;
        this.title = title;
        this.genre = genre;
        this.platform = platform;
        this.rating = rating;
        this.favorite = favorite;
    }

    getFavoriteText() {
        // Gör om favoritstatus till svensk text.
        return this.favorite ? "Ja" : "Nej";
    }

    createCard(showDetailsLink = true) {
        // Skapa ett återanvändbart spelkort.
        const article = document.createElement("article");
        article.className = "game-card";

        // Lägg in spelets information i kortet.
        article.innerHTML = `
            <h3>${this.title}</h3>
            <p><strong>Genre:</strong> ${this.genre}</p>
            <p><strong>Plattform:</strong> ${this.platform}</p>
            <p>⭐ ${this.rating}/10</p>

            ${
                showDetailsLink
                    ? `<a href="game.html?id=${this.id}">Visa spel</a>`
                    : ""
            }
        `;

        // Returnera det färdiga DOM-elementet.
        return article;
    }
}