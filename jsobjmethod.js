let employee=
{
    empname:"nav",
    empid:214,
    job:"engineer",
    salary :100000000,
    hike: function()
     {
return(this.salary*10/100);
    }
};
console.log(employee.hike());