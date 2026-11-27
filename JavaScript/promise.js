
//promise is used to handle asynchronous operations in javascript. It is a placeholder for a value that will be available in the future. It can be in one of the three states: pending, fulfilled, or rejected.
// asynchronous operations are those operations that take some time to complete and do not block the execution of other code. For example, fetching data from an API, reading a file, etc.

let bookingsucess=true;
const takalbook= new Promise((res,rej)=>{

    if(bookingsucess)
    {
        res(850);
    }
    else
    {
        rej();
    }
  

});

// takalbook.then((amt)=> console.log(`Booking successful! i will pay ${amt}`)).catch(()=> console.log('Booking failed!'));

//Or
try
{
takalbook.then(sucess).then(sucess).catch(failure);
}
catch(error)
{
    console.error('An error occurred:', error);
}
function sucess()
{
    console.log('Booking successful!');
}

function failure()
{
    console.log('Booking failed!');
}
console.log('Booking in progress...');
