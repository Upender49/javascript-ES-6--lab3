//import{updateEmployeeDetails} from './test-1.js'
//import{updateProductInfo} from './test-1.js'
//import{objectdestructiring} from './test-1.js'
//import{nestedobj} from './test-1.js'
//import { nestedarray } from "./test-1.js";
const employee = {name: 'Afroz', role: 'Developer', age: 28, location: 'IN'}
//console.log(updateEmployeeDetails(employee,'Senior Developer'))

const product = {id: 101, name: 'Laptop', price: 1000, category:'Electronics'}
//console.log(updateProductInfo(product,'10,true'))
  
//const user = {name: 'Afroz', age: 30, city: 'Hyderabad', country: 'INDIA' };
//console.log(objectdestructiring(user))

//const person = {name: 'Alice', address: {street: '123 Main St',
// city: 'Los Angeles', zip: '90001'}, age: 25};
//console.log(nestedobj(person))
const colors = ['red', 'green', 'blue', 'yellow']
//console.log(nestedarray(colors))
// import { matrix } from "./test-1.js";
// const mat = [[1, 2], [3, 4], [5, 6]]

// matrix(mat)
// import { swap } from "./test-1.js";
// let arr = [1,23];
// swap(arr);


// let a = 5;
// let b = 10;

// [a, b] = [b, a];

// console.log(a); // 10
// console.log(b); // 5
//import { arrayobj } from "./test-1.js";
const data = [{name: 'John', age: 30 }, { name: 'Jane', age: 25 }];
//arrayobj(data);
const nums = [10, 20, 30, 40, 50];

[nums[0], nums[2]] = [nums[2], nums[0]];

[nums[1], nums[3]] = [nums[3], nums[1]];

console.log(nums);
//import { arrayobj } from "./test-1.js";
const person = {
  name: 'John',
  age: 25,
  intrests: ['Reading', 'Traveling', 'Music']
};

//console.log(arrayobj(person));

//symbols

const sym1 = Symbol('id')
const sym2 = Symbol('id')
const user ={
    [sym1] : 'user123',
    [sym2] : 'Admin123'
};
console.log(user[sym1]);
console.log(user[sym2]);
const symbols = Object.getOwnPropertySymbols(user)
console.log(symbols)
console.log(user[symbols[0]]); // User123
console.log(user[symbols[1]]); // Admin456

import {sym} from './test-1.js'
sym();
import { customiter } from './test-1.js';
let arr = [1,2,3,4]
const obj6 = customiter(arr);
let i = arr,length;
let flag = obj6.next()

while(!flag.done){
    console.log(flag.value)
    flag = obj6.next()
}