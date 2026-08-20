// Gemensam adress för alla API-anrop.
const BASE_URL = "/api";

// Kontrollera svaret från servern och läs eventuell JSON.
async function handleResponse(response, errorMessage) {
    if (!response.ok) {
        throw new Error(errorMessage);
    }

    if (response.status === 204) {
        // DELETE kan lyckas utan att returnera någon data.
        return null;
    }

    return await response.json();
}

export async function getGames() {
    // Hämta alla spel.
    const response = await fetch(`${BASE_URL}/games`);

    return handleResponse(
        response,
        "Kunde inte hämta spelen"
    );
}

export async function getGame(id) {
    // Hämta ett spel med hjälp av dess ID.
    const response = await fetch(`${BASE_URL}/games/${id}`);

    return handleResponse(
        response,
        "Kunde inte hämta spelet"
    );
}

export async function addGame(game) {
    // Skapa ett nytt spel med POST.
    const response = await fetch(`${BASE_URL}/games`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(game)
    });

    return handleResponse(
        response,
        "Kunde inte lägga till spelet"
    );
}

export async function updateGame(id, game) {
    // Uppdatera ett befintligt spel med PUT.
    const response = await fetch(`${BASE_URL}/games/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(game)
    });

    return handleResponse(
        response,
        "Kunde inte uppdatera spelet"
    );
}

export async function deleteGame(id) {
    // Ta bort ett spel med DELETE.
    const response = await fetch(`${BASE_URL}/games/${id}`, {
        method: "DELETE"
    });

    return handleResponse(
        response,
        "Kunde inte ta bort spelet"
    );
}