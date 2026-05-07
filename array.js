//array is used to store multiple values in single variable
//let cars= ["tatapunch","benz","porsche"];
//another way
let cars = new Array("TP","scorpio");
console.log(cars);
console.log(cars[0]);//accessing element 
//change the element
cars[0]="opel";
console.log(cars);
console.log(cars[0]);
let myarray=[100,"welcome",10.15,true];
console.log(myarray);
//storing objects in array as asn elements
let aa={
     name:"navi",
     age:31,
};
let bb={
     name:aa,
     height:5.4,
     gender:"Female",
};


 let myarray1=[aa,bb];
 console.log(myarray1);
 //length of the array
 let fruits =["banana","orange","manago","banana","watermelon"];
 console.log(fruits.length);
 //looping elements from array , reading data individual array
 for(i=0;i>=fruits.length;i++)
    
 {
  fruits[i];  

 console.log(fruits[i]);
}
//for off loop
for(elem of fruits)
{
console.log(elem);
}
//recognize an array
console.log(typeof fruits);//object -array itself an object in js
console.log(Array.isArray(fruits));