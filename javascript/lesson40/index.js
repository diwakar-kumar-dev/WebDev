// console.log("giii")
let btn = document.querySelector("#revil-gift")
let h1 = document.querySelector("#gift")

function revilGift(){

    h1.classList.remove("hidden") 
    h1.classList.add("visible")
}

btn.addEventListener('click',revilGift)


let outer = document.querySelector("#outer")
let inner = document.querySelector("#inner")
let btn2 = document.querySelector("#btn2")

outer.addEventListener('click',(e) =>
{
    e.stopPropagation()
    console.log("outer");
})

inner.addEventListener('click',(e) =>
{
    e.stopPropagation()
    console.log("inner");
})

btn2.addEventListener('click',(e) =>
{
    e.stopPropagation()
    console.log("btn2");
})
