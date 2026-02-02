// Creo array
const funzioni = [
    () => console.log("lavoro completato!"),
    () => console.log("Non sono capace!")
];

// Ciclo for
for (let i = 0; i < funzioni.length; i++) {
    funzioni[i]();
}
