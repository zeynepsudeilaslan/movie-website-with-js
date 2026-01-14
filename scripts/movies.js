const apiKey = `5e68244f177d9b9e71b2caaf75550adc`;
const baseUrl = `https://api.themoviedb.org/3`;
const popularFilms = `${baseUrl}/movie/popular?api_key=${apiKey}`;
const upcomingFilms = `${baseUrl}/movie/upcoming?api_key=${apiKey}`;
const topratedFilms = `${baseUrl}/movie/top_rated?api_key=${apiKey}`;
const imageUrl = "https://image.tmdb.org/t/p/w500";

const moviesWrapper = document.querySelector(".movies-wrapper");

// ! FİLM KATEGORİLERİ İÇİN
const movieList = `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`;

// ! KATEGORİLERİ SAKLAYACAK DEĞİŞKEN
let genresMap = {};

// Kategorilerin seçimi
const popular = document.querySelector("#popular");
const upcoming = document.querySelector("#upcoming");
const toprated = document.querySelector("#toprated");

function filmKategorileriniListele(){
    fetch(movieList)
    .then(response => response.json())
    .then((data)=>{
        // console.log(data);
        
        data.genres.forEach((genre)=>{
            // console.log(genre);
            genresMap[genre.id] = genre.name;
            // console.log(genresMap);
        })
    })
}
filmKategorileriniListele();

// ! ilk olarak en çok oy alan filmler
fetch(topratedFilms)
.then(response => response.json())
.then((data)=>{
    // console.log(data);

    filmBilgileriniYazdir(data);
    
})

function filmBilgileriniYazdir(data){
    data.results.forEach((veri)=>{
        // console.log(veri);

        const date = new Date(veri.release_date);
        const formattedDate = date.toLocaleDateString("tr-TR" ,{
            day: "numeric",
            month :"long",
            year :"numeric"
        });

        const genreNames = veri.genre_ids.map((id)=>{
            return genresMap[id];
        }).slice(0,2);


        // MovieCard oluşturalım
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");
        movieCard.id = veri.id;

        movieCard.addEventListener("click",()=>{
            window.location.href = `detay.html?id=${veri.id}`;
        });

        movieCard.innerHTML = `
        <img src="${imageUrl}/${veri.poster_path}" alt="">
        <div class="movie-info">
            <h4>${veri.original_title}</h4>
            <p>${genreNames}</p>
            <p>${formattedDate}</p>
            <h6><span>IMDB</span><i class="fa-solid fa-star"></i>${veri.vote_average.toFixed(1)}</h6>
        </div>
        `;
        moviesWrapper.append(movieCard);
    })
}

// ! POPULER FİLMLERE TIKLADIĞIMDA İLGİLİ FİLMLER
popular.addEventListener("click",()=>{
    filmKategorileriniListele();
    popülerFilmleriYazdir();
})

function popülerFilmleriYazdir(){
    fetch(popularFilms)
    .then(response => response.json())
    .then((data)=>{
        console.log(data);
        moviesWrapper.innerHTML ="";
        filmBilgileriniYazdir(data);
        
    })
}

// ! VİZYONA GİRECEKLER İÇİN
upcoming.addEventListener("click",()=>{
    filmKategorileriniListele();
    vizyonaGirecekler();
})

function vizyonaGirecekler(){
    fetch(upcomingFilms)
    .then(response => response.json())
    .then((data)=>{
        console.log(data);
        moviesWrapper.innerHTML = "";
        filmBilgileriniYazdir(data);
    })
}

// ! EN ÇOK OY ALANLAR İÇİN
toprated.addEventListener("click",()=>{
    filmKategorileriniListele();
    enCokOyAlanlar();
})

function enCokOyAlanlar(){
    fetch(topratedFilms)
    .then(response => response.json())
    .then((data)=>{
        console.log(data);
        moviesWrapper.innerHTML = "";
        filmBilgileriniYazdir(data);
    })
}

// ! arama yaparak film bulma
const searchInput = document.querySelector("#searchInput");

function filmleriFiltrele(){
    searchInput.addEventListener("input",()=>{
        const searchTerm = searchInput.value.trim();

        if(!searchTerm){
            fetch(topratedFilms)
            .then(response => response.json())
            .then((data)=>{
                filmBilgileriniYazdir(data);
            });
            return;
        }

        fetch(`https://api.themoviedb.org/3/search/movie?query=${searchTerm}&api_key=${apiKey}`)
        .then(response => response.json())
        .then((data)=>{
            console.log(data);
            moviesWrapper.innerHTML="";
            filmBilgileriniYazdir(data);
        });

    })
}

filmleriFiltrele();
