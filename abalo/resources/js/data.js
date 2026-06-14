var data = {
    'produkte': [
        { name: 'Ritterburg', preis: 59.99, kategorie: 1, anzahl: 3 },
        { name: 'Gartenschlau 10m', preis: 6.50, kategorie: 2, anzahl: 5 },
        { name: 'Robomaster' ,preis: 199.99, kategorie: 1, anzahl: 2 },
        { name: 'Pool 250x400', preis: 250, kategorie: 2, anzahl: 8 },
        { name: 'Rasenmähroboter', preis: 380.95, kategorie: 2, anzahl: 4 },
        { name: 'Prinzessinnenschloss', preis: 59.99, kategorie: 1, anzahl: 5 }
    ],
    'kategorien': [
        { id: 1, name: 'Spielzeug' },
        { id: 2, name: 'Garten' }
    ]
};




function  getMaxPreis(d) {

    let maxProdukt = d.produkte[0];
    let maxPreis = maxProdukt.preis;

    for (const produkt of d.produkte) {
        if (produkt.preis > maxPreis) {
            maxPreis = produkt.preis;
            maxProdukt = produkt;
        }
    }
    // oder return maxProdukt['name']
    return maxProdukt.name;
}

function getMinPreisProdukt(d) {
    let minProdukt = d.produkte[0];
    let minPreis = minProdukt.preis;

    for (const produkt of d.produkte) {
        if (produkt.preis < minPreis) {
            minPreis = produkt.preis;
            minProdukt = produkt;
        }
    }
    return minProdukt;
}

function getPreisSum(d){
    let sum = 0;
    for (const produkt of d.produkte){
        sum +=produkt.preis;
    }
    return sum.toFixed(2);
}

function getGesamtWert(d){
    let gesamtWert=0;

    for (const produkt of d.produkte) {
        gesamtWert +=produkt.anzahl * produkt.preis;
    }

    return gesamtWert;
}

function getAnzahlProdukteOfKategorie(d,Kategorienamen){

    let kategorie = d.kategorien.find(k => k.name === Kategorienamen);
    if (!kategorie) return 0;

    let kategorieID = kategorie.id;
    let anzahl = 0;

    for (const produkt of d.produkte) {
        if (produkt.kategorie === kategorieID) {
            anzahl += produkt.anzahl;
        }
    }
    return anzahl;
}




console.log(getMaxPreis(data));
console.log(getMinPreisProdukt(data));
console.log(getPreisSum(data));
console.log(getGesamtWert(data));
console.log(getAnzahlProdukteOfKategorie(data, 'Garten'));





