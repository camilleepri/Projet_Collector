import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
    vus: 50, // 50 utilisateurs virtuels simultanés
    duration: '30s', // Pendant 30 secondes
};

export default function () {
    const url = 'http://localhost:3000/api/valider-annonce';
    const payload = JSON.stringify({
        titre: "Objet de test charge",
        description: "Description valide",
        prix: 100
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer Collector2026', // Le token de ton code musclé
        },
    };

    const res = http.post(url, payload, params);
    
    // Vérification que le serveur répond bien 200 OK
    check(res, { 'status is 200': (r) => r.status === 200 });
    sleep(1);
}