const numbers = [1, 2, 3, 4, 5]; // undefined

console.log(numbers.map(n => n * 2));        // [ 2, 4, 6, 8, 10 ]
console.log(numbers.filter(n => n % 2 === 0)); // [ 2, 4 ]
console.log(numbers.reduce((acc, n) => acc + n, 0)); // 15
