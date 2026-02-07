function genererBulletin() {
    const tauxHoraire = parseFloat(document.getElementById('tauxHoraire').value);
    const heuresBase = parseFloat(document.getElementById('heuresBase').value);
    const heuresSup = parseFloat(document.getElementById('heuresSup').value) || 0;
    const statut = document.getElementById('statut').value;

    // 1. Calcul du Brut
    const salaireBase = heuresBase * tauxHoraire;
    const montantHeuresSup = heuresSup * (tauxHoraire * 1.25);
    const brutTotal = salaireBase + montantHeuresSup;

    // 2. Définition des Taux (Moyennes françaises simplifiées)
    const cotisations = [
        { nom: "Santé (Sécurité Sociale)", taux: 0.004, base: brutTotal }, 
        { nom: "Retraite (Base et Complémentaire)", taux: 0.11, base: brutTotal },
        { nom: "Famille / CSG-CRDS", taux: 0.097, base: brutTotal * 0.9825 },
        { nom: "Chômage", taux: 0.00, base: brutTotal } // Part salarié souvent à 0% depuis 2018, mais reste affiché
    ];

    // Ajout d'une ligne spécifique pour les Cadres (APEC)
    if (statut === 'cadre') {
        cotisations.push({ nom: "Cotisation APEC (Cadre)", taux: 0.0006, base: brutTotal });
    }

    // 3. Génération des lignes du tableau
    let htmlTable = `
        <tr>
            <td>Salaire de Base (${heuresBase}h)</td>
            <td>${salaireBase.toFixed(2)}</td>
            <td>-</td>
            <td>${salaireBase.toFixed(2)} €</td>
        </tr>
        <tr>
            <td>Heures Supplémentaires (25%)</td>
            <td>${montantHeuresSup.toFixed(2)}</td>
            <td>125%</td>
            <td>${montantHeuresSup.toFixed(2)} €</td>
        </tr>
        <tr style="background:#eee; font-weight:bold;">
            <td colspan="3">TOTAL BRUT</td>
            <td>${brutTotal.toFixed(2)} €</td>
        </tr>
    `;

    let totalRetenues = 0;
    cotisations.forEach(c => {
        let montant = c.base * c.taux;
        totalRetenues += montant;
        htmlTable += `
            <tr>
                <td>${c.nom}</td>
                <td>${c.base.toFixed(2)}</td>
                <td>${(c.taux * 100).toFixed(2)}%</td>
                <td class="negative">-${montant.toFixed(2)} €</td>
            </tr>
        `;
    });

    // 4. Affichage final
    const net = brutTotal - totalRetenues;
    document.getElementById('corpsBulletin').innerHTML = htmlTable;
    document.getElementById('resNet').innerText = net.toFixed(2) + " €";
    document.getElementById('bulletin').style.display = 'block';
}