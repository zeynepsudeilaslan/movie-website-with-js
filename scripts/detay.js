const apiKey = `5e68244f177d9b9e71b2caaf75550adc`;
const baseUrl = "https://api.themoviedb.org/3";
const imageUrl = "https://image.tmdb.org/t/p/w500";

// ! URLDEN FİLM İDSİNİ ALMAK İÇİN
const urlParams = new URLSearchParams(window.location.search);
const filmId = urlParams.get("id");
console.log(filmId);

// ! Film detayları için apiyi hazırlayalım
const filmDetailsUrl = `${baseUrl}/movie/${filmId}?api_key=${apiKey}`;
console.log(filmDetailsUrl); 


// ! OYUNCULARLA İLGİLİ APİ İÇİN
const filmCreditUrl = `https://api.themoviedb.org/3/movie/${filmId}/credits?api_key=${apiKey}`;
console.log(filmCreditUrl);


// ! FİLM FRAGMANI İÇİN APİ
const filmVideo = `https://api.themoviedb.org/3/movie/${filmId}/videos?api_key=${apiKey}`;
console.log(filmVideo);




fetch(filmDetailsUrl)
.then(response=>response.json())
.then((data)=>{
    console.log(data);
    filmBilgileriniGoster(data);
});

// ! Film DETAYLARINI KAPSAYACAK SAYFA
const filmWrapper = document.querySelector(".film-detay-wrapper");

function filmBilgileriniGoster(data){

    //KATEGORİ İSİMLERİ İÇİN
    const genreNames = data.genres.map((genre)=>{
        return genre.name;
    })

    // TARİH FORMATLAMA
    const date = new Date(data.release_date);
    const formattedDate = date.toLocaleDateString("tr-TR" ,{
            day: "numeric",
            month :"long",
            year :"numeric"
        });

    // PUANLAMA
    const vote = data.vote_average.toFixed(1);

    //Resim
    const posterPath = data.poster_path ? `${imageUrl}/${data.poster_path}` : `https://demofree.sirv.com/nope-not-here.jpg`;
    

    filmWrapper.innerHTML=
    `
    <div class="film-detay">
        <img src="${posterPath}" alt="">
        <div class="film-bilgileri">
            <h2>${data.title}</h2>
            <p><strong>Kategoriler:</strong>${genreNames}</p>
            <p><strong>Çıkış Tarihi:</strong>${formattedDate}</p>
            <p><strong>IMDB Puanı:</strong>${vote || 4}</p>
            <p><strong>Özet:</strong>${data.overview}</p>
            <button class ="fragman-izle-btn">Fragmanı izle</button>
        </div>
    </div>`

    const fragmanBtn = document.querySelector(".fragman-izle-btn");
    fragmanBtn.addEventListener("click",fragmanBilgileriniAl);
    ;
}

function fragmanBilgileriniAl(){

    // ! FRAGMAN BİLGİLERİNİ GÖSTEREN YAPI
    fetch(filmVideo)
    .then(response => response.json())
    .then((data)=>{
        console.log(data);

        const fragman = data.results.find((video)=>{
            return video.type == "Trailer" && video.site == "YouTube";
        })
        if(fragman){
            const fragmanUrl = `https://www.youtube.com/watch?v=${fragman.key}`;
            window.open(fragmanUrl ,"_blank");
        }else{
            alert("Bu filme ait fragman bulunamadı");
        }

        // console.log(fragman);
    })
    .catch((error)=>{
        console.log(`Hata : ${error}`);
    });

}

// ! OYUNCU BİLGİLWRİMİ GÖSTERMEK İÇİN
fetch(filmCreditUrl)
.then(response => response.json())
.then((data)=>{
    console.log(data);
    oyuncuBilgileriniGoster(data.cast);
})

function oyuncuBilgileriniGoster(oyuncu){
    console.log(oyuncu);
}
