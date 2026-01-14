const apiKey = `5e68244f177d9b9e71b2caaf75550adc`;
const baseUrl = "https://api.themoviedb.org/3";
const imageUrl = "https://image.tmdb.org/t/p/w500";
const creditsUrl = "https://image.tmdb.org/t/p/w200";

// ! URLDEN SERİES İDSİNİ ALMAK İÇİN
const urlParams = new URLSearchParams(window.location.search);
const seriesId = urlParams.get("id");
console.log(seriesId);

// ! SERİES detayları için apiyi hazırlayalım
const seriesDetailUrl = `${baseUrl}/tv/${seriesId}?api_key=${apiKey}`;
console.log(seriesDetailUrl); 

//! DİZİ OYUNCULARI İLE İLGİLİ APİ
const seriesCreditsUrl = `https://api.themoviedb.org/3/tv/${seriesId}/credits?${apiKey}`;

console.log(seriesCreditsUrl); 



fetch(seriesDetailUrl)
.then(response=>response.json())
.then((data)=>{
    console.log(data);
    diziDetaylariniGoster(data);
});

// ! DİZİ BİLGİLERİNİ KAPSAYACAK ALAN
const serieDetayWrapper = document.querySelector(".serie-detay-wrapper");

function diziDetaylariniGoster(data){


     const genreNames = data.genres.map((genre)=>{
        return genre.name;
    })

    const date = new Date(data.first_air_date);
    const formattedDate = date.toLocaleDateString("tr-TR" ,{
            day: "numeric",
            month :"long",
            year :"numeric"
        });

    serieDetayWrapper.innerHTML = `
    <div class="serie-detay">
        <img src="${imageUrl}/${data.poster_path}" alt="">
        <div class="serie-bilgileri">
            <h2>${data.original_name}</h2>
            <p><strong>Kategoriler:</strong>${genreNames}</p>
            <p><strong>Çıkış Tarihi:</strong>${formattedDate}</p>
            <p><strong>IMDB Puanı:</strong>${data.vote_average.toFixed(1)}</p>
            <p><strong>Özet:</strong>${data.overview}</p>
        </div>
    </div>

    `;
}


// ! OYUNCU BİLGİLERİNİ GÖSTERMEK İÇİN
fetch(`https://api.themoviedb.org/3/tv/${seriesId}/credits?api_key=${apiKey}`)
.then(response => response.json())
.then((data)=>{
    console.log(data);
    oyuncuBilgileriniGoster(data.cast);
    
})
function oyuncuBilgileriniGoster(data){

    data.forEach((oyuncu)=>{
        const oyuncularWrapper = document.querySelector(".oyuncular-wrapper");

            oyuncularWrapper.innerHTML +=
            `
            <div class="oyuncu-card">
                <img src="${creditsUrl}/${oyuncu.profile_path}" alt="">
                <h4>${oyuncu.name}</h4>
                <p><strong>Karakter:</strong>${oyuncu.character}</p>
            </div>
            `

    })
    
}