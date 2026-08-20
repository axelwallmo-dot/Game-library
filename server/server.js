// Importera webbservern och verktyg för filsökvägar.
const express = require("express");
const path = require("path");

// Skapa Express-applikationen och välj port.
const app = express();
const PORT = 3000;

// Gör det möjligt att läsa JSON från request body.
app.use(express.json());

// Hämta alla spel
app.get("/api/games", async (req, res) => {
    try {
        // Hämta alla spel från json-server.
        const response = await fetch("http://localhost:3001/games");

        // Skicka vidare felstatus från databasservern.
        if (!response.ok) {
            return res.status(response.status).json({
                error: "Kunde inte hämta spelen"
            });
        }

        // Skicka spellistan tillbaka till klienten.
        const data = await response.json();
        res.json(data);

    } catch (error) {
        // Hantera fel vid hämtning av alla spel.
        console.error("Fel vid hämtning av spel:", error);

        res.status(500).json({
            error: "Kunde inte hämta spelen"
        });
    }
});

// Hämta ett specifikt spel
app.get("/api/games/:id", async (req, res) => {
    try {
        // Läs ID:t från URL:en och hämta rätt spel.
        const id = req.params.id;

        const response = await fetch(`http://localhost:3001/games/${id}`);

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Spelet kunde inte hittas"
            });
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        // Hantera fel vid hämtning av ett spel.
        console.error("Fel vid hämtning av spel:", error);

        res.status(500).json({
            error: "Kunde inte hämta spelet"
        });
    }
});

// Skapa ett nytt spel.
app.post("/api/games", async (req, res) => {
    try {
    // Skicka klientens data vidare till json-server.
        const response = await fetch("http://localhost:3001/games", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Kunde inte lägga till spelet"
            });
        }

        // Returnera det skapade spelet med status 201.
        const data = await response.json();

        res.status(201).json(data);

    } catch (error) {
        // Hantera fel vid skapande av spel.
        console.error("Fel vid skapande av spel:", error);

        res.status(500).json({
            error: "Kunde inte lägga till spelet"
        });
    }
});

// Uppdatera ett befintligt spel.
app.put("/api/games/:id", async (req, res) => {
    try {
        // Läs ID:t och skicka de nya värdena vidare.
        const id = req.params.id;

        const response = await fetch(`http://localhost:3001/games/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Kunde inte uppdatera spelet"
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        // Hantera fel vid uppdatering av spel.
        console.error("Fel vid uppdatering:", error);

        res.status(500).json({
            error: "Kunde inte uppdatera spelet"
        });
    }
});

// Ta bort ett spel.
app.delete("/api/games/:id", async (req, res) => {
    try {
        // Läs ID:t och ta bort spelet i json-server.
        const id = req.params.id;

        const response = await fetch(`http://localhost:3001/games/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Kunde inte ta bort spelet"
            });
        }

        // Status 204 betyder att borttagningen lyckades utan svarskropp.
        res.status(204).end();

    } catch (error) {
        // Hantera fel vid borttagning av spel.
        console.error("Fel vid borttagning:", error);

        res.status(500).json({
            error: "Kunde inte ta bort spelet"
        });
    }
});

// Servera statiska HTML-, CSS- och JavaScript-filer.
app.use(express.static(path.join(__dirname, "../public")));

// Starta servern.
app.listen(PORT, () => {
    console.log(`Webbservern körs på http://localhost:${PORT}`);
});