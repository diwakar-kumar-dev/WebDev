


// API = "http://www.omdbapi.com/?apikey=4b6b13b2&"

const movieForm = document.querySelector("#movieForm");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");

movieForm.addEventListener("submit",(e) =>{
    e.preventDefault();

    let query = movieInput.value.trim()
    if(!query){
        return

    }

    console.log(query);
    searchMovie(query)
});

async function searchMovie(movieName){

    movieHub.innerHTML =`<div class="loader"></div>`

    let response = await fetch(`http://www.omdbapi.com/?apikey=4b6b13b2&s=${movieName}`);

    let data = await response.json()
    console.log(data);
    if(data.response === "True")
    {
        displayMovies(data.Search)
    }else{
        console.log(data.Error);
        movieHub.innerHTML =`<p>${data.Error}</p>`
    }

    

}

function displayMovies(data){
    movieHub.innerHTML=""
  data .forEach((movie) =>{
     const div  = document.createElement("div")
     div .dataset.id = movie.imdbID
     div.setAttribute("class" , "movie-card")
    div.innerHTML =
    `
            <div>
                <img src=${movie.Poster} alt="img">
            </div>
            <div>
                <p> ${movie.Title}</p>
                <p> ${movie.Year}</p>
            </div>
        `
       
    movieHub.append(div)
  })

}

movieHub.addEventListener("click" , (e) =>{
    e.stopPropagation();
    const movieCard = e.target.closest("movie-card")

    // const imdb
})