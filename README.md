# Negozio Virtuale

Simulazione di un negozio in HTML, CSS e JavaScript.

[Apri il negozio su GitHub Pages](https://fantasticdima.github.io/Negozio-Virtuale/inserimento.html)

1. Inserisci il nome, il prezzo e la quantità di ogni oggetto.
2. Vai al catalogo, scegli le quantità e compila i dati del cliente.
3. Premi **Acquista** per vedere lo scontrino e **Stampa** per stamparlo.

Il catalogo e l'ultimo acquisto vengono salvati nel `localStorage` del browser. I dati del cliente sono controllati con espressioni regolari. La stampa usa [Print.js](https://printjs.crabbly.com/) oppure la stampa del browser se la libreria non è disponibile.

## Avvio in locale

Apri la cartella con Live Server oppure avvia `python -m http.server 8000` e vai su [inserimento.html](http://localhost:8000/inserimento.html).
