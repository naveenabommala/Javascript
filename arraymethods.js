//in js array itself is an objects, which contain ceratin number of methods
//tostring, join, concat,sort,reverse,push ,pop,shift, unshift,delete ,slice
let fruits=["banana","mango","apple","orange"];
// tostring ,join() methods
console.log(fruits.toString());
console.log(fruits.join("*"));
//pop() -other method will removes last element of array 
fruits=["banana","mango","apple","orange"];
console.log(fruits.pop());
console.log(fruits);
//push() method -adds new elemts to end 
fruits=["banana","mango","apple","orange"];
console.log(fruits.push("kiwi"));
console.log(fruits);
//shift() method -removes the first array eleemt shifts all other elements to lower index
fruits=["banana","mango","apple","orange"];
console.log(fruits.shift());
console.log(fruits);

//unshift method - adds new elemet to array at begining and others will move to next
fruits=["banana","mango","apple","orange"];
console.log(fruits.unshift("waterlemon"));
console.log(fruits);
//deelet elements from array 
delete fruits[2];
console.log(fruits);
//conact() -joining/merging two or more arrays
let arr1 =[10,20];
let arr2 =["a","b","c"];
console.log(arr1.concat(arr2));
let arr3 =["x","y","z"];
console.log(arr1.concat(arr2,arr3));
//slice()slices a piece of an arry and creates new aray from remaining 
fruits=["banana","mango","apple","orange","wm"];
console.log(fruits.slice(2));
//sort(); sort the elements from array
console.log(fruits.sort());
//console.log(fruits.length);
let numeric =[111,2,220,33];
console.log(numeric.sort((a,b)=>a-b));
//reverse method - change the originlity 
fruits=["banana","mango","apple","orange"];
console.log("OA elements:" +fruits);
fruits.reverse()
console.log("after reverse:" +fruits);