
let reachA=new Promise((resolve,reject)=>
{
        const reached=true;
        if(reached)
        {
           setTimeout( resolve,5000,"Ram reached");
        }
        else
        {
            reject("Ram Not reached");
        }   
}
)

function reachB (){
 return new Promise((resolve,reject)=>
{
        const reached=true;
        if(reached)
        {
           setTimeout( resolve,2000,"Karan reached");
        }
        else
        {
            reject("Karan Not reached");
        }   
}
)
}
let reachC=new Promise((resolve,reject)=>
{
        const reached=false;
        if(reached)
        {
           setTimeout( resolve,4000,"Athish reached");
        }
        else
        {
            reject("Athish Not reached");
        }   
}
)

// try
// {
//     reachA.then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
//     reachB().then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
//     reachC.then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));

// }
// catch (error)
// {
//     console.error('An error occurred:', error);
// }

// Promise.all([reachA,reachB(),reachC]).then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
// Promise.allSettled([reachA,reachB(),reachC]).then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
Promise.race([reachA,reachB(),reachC]).then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
Promise.any([reachA,reachB(),reachC]).then((messg)=>console.log(messg)).catch((messg)=>console.log(messg));
