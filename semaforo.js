const EventEmitter = require('events');

class Carrello extends EventEmitter {
  constructor() {
    super();
    this.prodotti = [];
    this.totale = 0;
  }
  
  aggiungiProdotto(nome, prezzo, quantita = 1) {
    // aggiungo prodotto
    const prodotto = { nome, prezzo, quantita };
    this.prodotti.push(prodotto);

    // aggiorno totale
    this.totale += prezzo * quantita;

    // evento prodotto aggiunto
    this.emit('prodotto-aggiunto', prodotto);

    // evento sconto se totale > 100
    if (this.totale > 100) this.emit('sconto-disponibile', this.totale);
  }
  
  rimuoviProdotto(nome) {
    const index = this.prodotti.findIndex(p => p.nome === nome);
    if (index !== -1) {
      const prodotto = this.prodotti.splice(index, 1)[0];
      this.totale -= prodotto.prezzo * prodotto.quantita;
      this.emit('prodotto-rimosso', prodotto);
    }
  }
  
  svuota() {
    this.prodotti = [];
    this.totale = 0;
    this.emit('carrello-svuotato');
  }
  
  getTotale() {
    return this.totale;
  }
}

// creo carrello
const carrello = new Carrello();

// listener semplici
carrello.on('prodotto-aggiunto', p => console.log(`Aggiunto: ${p.nome} x${p.quantita}`));
carrello.on('prodotto-rimosso', p => console.log(`Rimosso: ${p.nome} x${p.quantita}`));
carrello.on('sconto-disponibile', t => console.log(`Totale ${t} > 100, sconto disponibile!`));
carrello.on('carrello-svuotato', () => console.log("Carrello svuotato!"));

// totale sempre aggiornato
const aggiornaTotale = () => console.log(`Totale: ${carrello.getTotale()}`);
carrello.on('prodotto-aggiunto', aggiornaTotale);
carrello.on('prodotto-rimosso', aggiornaTotale);
carrello.on('carrello-svuotato', aggiornaTotale);

// test
carrello.aggiungiProdotto('Laptop', 899, 1);
carrello.aggiungiProdotto('Mouse', 25, 2);
carrello.rimuoviProdotto('Mouse');
carrello.svuota();
