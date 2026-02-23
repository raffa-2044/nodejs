const now = new Date(); // undefined

console.log(now.toISOString()); // '2025-10-12T10:30:00.000Z'
console.log(now.getFullYear()); // 2025
console.log(now.setMonth(11));  // 1765432200000
console.log(now.toLocaleDateString('it-IT')); // '12/12/2025'

