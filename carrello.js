const EventEmitter = require('events');

class Carrello extends EventEmitter {
  constructor() {
    super();
    this.prodotti = [];
    this.totale = 0;
  }
  
  aggiungiProdotto(nome, prezzo, quantita = 1) {
    const prodotto = {nome, prezzo, quantita};
    this.prodotti.push(prodotto);
    this.totale += prezzo * quantita;
    this.emit('prodotto-aggiunto', prodotto);
    if(this.totale > 100)
      this.emit('sconto-disponibile', this.totale);
  }
  
  rimuoviProdotto(nome) {
    let prodotto = null;
    const nuoviProdotti = [];
    for(let i=0; i<this.prodotti.length; i++){
      if(this.prodotti[i].nome == nome && prodotto == null){
        prodotto = this.prodotti[i];
        this.totale -= this.prodotti[i].prezzo * this.prodotti[i].quantita;
      } else {
        nuoviProdotti.push(this.prodotti[i]);
      }
    }
    this.prodotti = nuoviProdotti;
    if(prodotto !== null)
      this.emit('prodotto-rimosso', prodotto);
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

const carrello = new Carrello();

carrello.on('prodotto-aggiunto', function(prodotto){
  console.log("Aggiunto: "+prodotto.nome+" x"+prodotto.quantita);
});

function aggiornaTotale(){
  console.log("Totale: "+carrello.getTotale());
}
carrello.on('prodotto-aggiunto', aggiornaTotale);
carrello.on('prodotto-rimosso', aggiornaTotale);
carrello.on('carrello-svuotato', aggiornaTotale);

carrello.on('sconto-disponibile', function(t){
  console.log("Totale "+t+" > 100, sconto disponibile!");
});

carrello.on('carrello-svuotato', function(){
  console.log("Carrello svuotato!");
});

carrello.aggiungiProdotto('Laptop', 899, 1);
carrello.aggiungiProdotto('Mouse', 25, 2);
carrello.rimuoviProdotto('Mouse');
carrello.svuota();
