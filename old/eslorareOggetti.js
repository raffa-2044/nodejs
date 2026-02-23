const person = { name: 'Mario', age: 30, city: 'Roma' }; // undefined

console.log(Object.keys(person));   
// [ 'name', 'age', 'city' ]

console.log(Object.values(person)); 
// [ 'Mario', 30, 'Roma' ]

console.log(Object.entries(person)); 
// [
//   [ 'name', 'Mario' ],
//   [ 'age', 30 ],
//   [ 'city', 'Roma' ]
// ]

