//poly means many , morph means forms
class shape
{
 draw() // method 
    {
        return "I am generic shape" ;
    }
}
class square extends shape{
    draw()
    {
        return "i am square";
    }
}
class circle extends shape{
    draw()
    {
        return "i am circle";
    }
}
let s = new shape()// s is variable 
s.draw();     //calling method
console.log(s.draw());
 s= new square()
s.draw();
console.log(s.draw());
s= new circle()
s.draw();
console.log(s.draw());
