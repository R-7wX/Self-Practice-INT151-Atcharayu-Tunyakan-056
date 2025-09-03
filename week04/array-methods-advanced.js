let numbers = [1,2,3,4,5];
let doubled = numbers.map(n => n*2);
console.log(doubled);
let even = numbers.filter(n => n%2===0);
console.log(even);
let sum = numbers.reduce((a,b)=>a+b,0);
console.log(sum);