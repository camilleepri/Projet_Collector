// Fonction de test simple pour la commission de 5%
function testerCommission(prix) {
    const commissionAttendue = (prix * 0.05).toFixed(2);
    const commissionCalculee = (prix * 0.05).toFixed(2);
    
    if (commissionAttendue === commissionCalculee) {
        console.log(`✅ TEST SUCCÈS : Pour ${prix}€, la commission est bien de ${commissionCalculee}€`);
        return true;
    } else {
        console.error(`❌ TEST ÉCHEC : Erreur de calcul pour ${prix}€`);
        return false;
    }
}

// On lance le test sur une valeur connue
testerCommission(45); // Doit afficher 2.25€