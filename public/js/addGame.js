import { addGame } from "./api.js";

// Hämta formuläret från sidan.
const form = document.querySelector("#game-form");

// Körs när användaren skickar formuläret.
form.addEventListener("submit", async (event) => {
    // Hindra sidan från att laddas om.
    event.preventDefault();

    // Läs formulärets värden och skapa ett spelobjekt.
    const game = {
        title: document.querySelector("#title").value,
        genre: document.querySelector("#genre").value,
        platform: document.querySelector("#platform").value,
        // Gör om betyget från text till ett tal.
        rating: Number(document.querySelector("#rating").value),
        // En kryssruta ger true eller false.
        favorite: document.querySelector("#favorite").checked
    };

    try {
        // Skicka det nya spelet till API:et.
        await addGame(game);

        // Visa resultatet och töm formuläret.
        alert("Spelet har lagts till!");

        form.reset();
    } catch (error) {
        // Visa ett meddelande om något gick fel.
        console.error(error);
        alert("Något gick fel.");
    }
});