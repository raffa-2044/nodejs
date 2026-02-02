// funzione arrow hoFinito
const hoFinito = () => console.log("lavoro completato!");

// funzione arrow nonRiesco
const nonRiesco = () => console.log("Non sono capace!");

// funzione pippo(callback) 
const pippo = (callback) => {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
    callback();
};

// Invoco pippo 
let callback = hoFinito;
pippo(hoFinito);
callback = nonRiesco;
pippo(nonRiesco);
