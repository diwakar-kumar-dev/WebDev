
const form = document.querySelector("#form")
 const username = document.querySelector("#username") 
 const bio = document.querySelector("#bio")                  
 const curr_char = document.querySelector("#curr_char")
 const passwordhind = document.querySelector("#password-hind")
const password = document.querySelector("#password") 


form.addEventListener("submit" , (e) =>{
    e.preventDefault();

    // const name = document.querySelector("#name") .value
    // const password = document.querySelector("#password") .value

    if(username.value.trim().length ==0){
        console.log("Enter your name")
        
    }
    const email = document.querySelector("#email") .value

    console.log({username: username.value, password: password.value,email})
})

// bio.addEventListener("input" ,(e) =>{
//     const remaining = 150 - bio.value.length;

//     curr_char.textContent =`${remaining} remaining word`
// })

// password.addEventListener("focus",(e) =>{
// passwordhind.classList.remove("hidden")
// })

// passwordhind.addEventListener("blur",(e) =>{
// passwordhind.classList.add("hidden")
// })