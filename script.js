// console.log("First message");

// setTimeout(() => {
//     console.log("Second message (after 2 seconds)");
// }, 2000);

// console.log("Third message");


fetch("https://zenquotes.io/api/quotes")
.then(Response => Response.json())
.then(data => {
    console.log("Here's your advice:", data.slip.advice);
})
.catch(error => console.error("Error:", error));


// async function getAdvice(){
//     try{
//         let response = await fetch("https://api.adviceslip.com/advice");
//         let data = await response.json()
//         console.log("Here's your advice:", data.slip.advice);
//     }catch (error) {
//         console.error("Error:", error);
//     }
// }

// getAdvice();