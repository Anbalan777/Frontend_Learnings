let a =undefined;

try
{
    console.log(a.name);
}
catch(error)
{
    console.log("Error: "+error.message);
}
finally
{
    console.log("Finally block executed");
}
for(let i=0;i<5;i++)
{
    console.log(i+"\n");
}
