const apiKey = `5e68244f177d9b9e71b2caaf75550adc`;
const baseUrl = `https://api.themoviedb.org/3`;
const imageUrl = "https://image.tmdb.org/t/p/w500";
const popularSeries = `https://api.themoviedb.org/3/tv/popular?api_key=${apiKey}`;

// ! KATEGORİ BİLGİLERİNİ ALALIM
const seriesList =`https://api.themoviedb.org/3/genre/tv/list?api_key=${apiKey}`;

// ! KATEGORİLERİ TUTAN OBJE
const serieCategory ={};

fetch(seriesList)
.then(response =>response.json())
.then((data)=>{
    console.log(data);

    data.genres.forEach((genre)=>{
        serieCategory[genre.id]= genre.name;
    })
    console.log(serieCategory);
})


// ! SAYFA AÇILDIĞINDA POPÜLER FİLMLER EKRANA GELSİN
fetch(popularSeries)
.then(response=>response.json())
.then((data)=>{
    console.log(data);
    diziBilgileriniGoster(data);

})


const seriesWrapper = document.querySelector(".series-wrapper");

function diziBilgileriniGoster(data){

    data.results.forEach((dizi)=>{
        const serieCard = document.createElement("div");
        serieCard.classList.add("serie-card");
        serieCard.id = dizi.id;

        //KATEGORİ İSİMLERİ İÇİN
        const genreNames = dizi.genre_ids.map((id)=>{
            return serieCategory[id];
        })
        // console.log(genreNames);


        // TARİH FORMATLAMA
        const date = new Date(dizi.first_air_date);
        const formattedDate = date.toLocaleDateString("tr-TR" ,{
            day: "numeric",
            month :"long",
            year :"numeric"
        });

        serieCard.addEventListener("click", ()=>{
            window.location.href= `series-detay.html?id=${dizi.id}`;
        })

        serieCard.innerHTML = `
        <img src="${imageUrl}/${dizi.poster_path}" alt="">
        <div class="serie-info">
            <h4>${dizi.name}</h4>
            <p>${genreNames.slice(0,2)}</p>
            <p>${formattedDate}</p>
            <h6><span>IMDB</span><i class="fa-solid fa-star"></i>${dizi.vote_average.toFixed(1)}</h6>
        </div> 
        `;
        seriesWrapper.append(serieCard);

        

    })
}

// ! dizi sayfasında arama yapamka için
const searchInput = document.querySelector("#searchInput");

function diziFiltrele(){
    searchInput.addEventListener("input", ()=>{
        const searchTerm =searchInput.value.trim();

        fetch(`https://api.themoviedb.org/3/search/tv?query=${searchTerm}&api_key=${apiKey}`)
        .then(response => response.json())
        .then((data)=>{
            console.log(data);
            seriesWrapper.innerHTML ="";
            diziBilgileriniGoster(data);
        
        });

    })
}
diziFiltrele();