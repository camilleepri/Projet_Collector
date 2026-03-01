const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Base de données temporaire en mémoire
let annonces = [
    // Annonce d'exemple pour le lancement
    {
        id: 1,
        titre: "Figurine Boo",
        prix: 10,
        description: "Modèle Funko Pop très recherché.",
        imageUrl: "https://m.media-amazon.com/images/I/51igjho+h-L.jpg",
        commission: "0.50",
        date: new Date().toLocaleString()
    }
];

const logger = (message) => {
    const log = `[${new Date().toISOString()}] ${message}\n`;
    fs.appendFileSync('collector-access.log', log);
};

// ROUTE 1 : Récupérer toutes les annonces
app.get('/api/annonces', (req, res) => {
    res.json(annonces);
});

// ROUTE 2 : Valider et enregistrer une annonce
app.post('/api/valider-annonce', (req, res) => {
    const { titre, prix, description, imageUrl } = req.body;
    const token = req.headers['authorization'];

    // 1. Authentification
    if (token !== 'Bearer Collector2026') {
        return res.status(401).json({ error: "Non autorisé" });
    }

    // 2. Validations Métier (Anti-fraude)
    if (!titre || !prix || !imageUrl) {
        return res.status(400).json({ motif: "Champs obligatoires manquants" });
    }

    if (prix > 15000) {
        logger(`REFUS : Prix hors limites (${prix}€) - ${titre}`);
        return res.status(400).json({ motif: "Prix hors limites (Plafond 15k€)" });
    }

    const regexContact = /(0[1-9][0-9]{8}|[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})/i;
    if (regexContact.test(description)) {
        logger(`REFUS : Coordonnées détectées - ${titre}`);
        return res.status(400).json({ motif: "Coordonnées interdites dans la description" });
    }

    // Succès : Enregistrement
    const nouvelleAnnonce = {
        id: Date.now(),
        titre,
        prix,
        description,
        imageUrl, // Stockage de l'URL de l'image
        commission: (prix * 0.05).toFixed(2),
        date: new Date().toLocaleString()
    };

    annonces.push(nouvelleAnnonce);
    logger(`SUCCÈS : Annonce publiée - ${titre} (${prix}€)`);
    
    res.json({ message: "Annonce publiée !", annonce: nouvelleAnnonce });
});

app.listen(PORT, () => {
    console.log(`🚀 Serveur Collector Premium lancé sur http://localhost:${PORT}`);
});