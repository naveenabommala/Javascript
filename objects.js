//person is object
let person=
{
//fn , ln, age, height , weight are properties
firstname:"nav",
lastname:"bom",
age:31,
height:5.4,
weight:55
}
//accessing object properties
console.log(person["firstname"]);
console.log(person.lastname);
console.log(person.weight);
//addnew property to existing object
person.gender="female";
console.log(person.gender);
//update existing property
person.age=40;
console.log(person.age);
//remove the property from object
delete person.height;
console.log(person.height);
console.log("*******looping statements*****");
//for in loop
for(let x in person)
{
    console.log(x);
}
//value 
for(let x in person)
{
    console.log(person[x]);
}
//priniting properties and values together
for(let x in person)
{
    console.log(x+"  "+person[x]);
}