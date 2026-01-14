// ! SAĞ VE SOL BUTONLARA TIKLADIĞIMDA HAREKET ETTİRME
const leftBtn = document.querySelector("#left_btn");
const rightBtn = document.querySelector("#right_btn");
const cards = document.querySelector(".cards");

leftBtn.addEventListener("click",()=>{
    cards.scrollLeft -= 250;
})

rightBtn.addEventListener("click",()=>{
    cards.scrollLeft += 250;
});

// ! DURDUR / OYNAT BUTONU
function videoOynat(){
    const video = document.querySelector("video");
    const play = document.querySelector("#play");

    play.addEventListener("click",()=>{
        if(video.paused){
            play.innerHTML = `Play <i class="bi bi-pause-fill"></i>`
            video.play();
        }else{
            play.innerHTML = `Watch <i class="bi bi-play-fill"></i>`
            video.pause();
        }
    })
}
videoOynat();

// ! İNDİR BUTONUNA BASINCA İLGİLİ DOSYANIN BİLGİSAYARA İNDİRİLMESİ

function videoIndir(){
    const downloadBtn = document.querySelector("#download_main");
    downloadBtn.addEventListener("click",()=>{
        const video = document.querySelector("video");
        const videoSource = video.src;
        
        const downloadLink = document.createElement("a");
        downloadLink.href=videoSource;
        downloadLink.download = "video.mp4";

        document.body.appendChild(downloadLink);
        downloadLink.click();

        document.body.removeChild(downloadLink);
    })
}   
videoIndir();


// ! SAYFAYA JSON ÜZERİNDEN GETİRME
const url = "movie.json";
fetch(url)
.then(response =>response.json())
.then((data)=>{
    console.log(data);

    data.forEach((film)=>{
        filmBilgileriEkle(film);
    })
    arkaplanYap(data);
})

function filmBilgileriEkle(film){
    cards.innerHTML += `
        <a href="#" class="card" data-video="${film.trailer}">
            <img class="poster" src="${film.sposter}" alt="">
                <div class="rest_card">
                    <img src="${film.bposter}" alt="">
                    <div class="cont">
                        <h4>${film.name}</h4>
                        <div class="sub">
                        <p>${film.genre},${film.date}</p>
                        <h3><span>${film.imdb}</span><i class="fa-solid fa-star"></i>9.6</h3>
                    </div>
                </div>
            </div>
        </a>
    `
}

// ! 
function arkaplanYap(data){
    const indexVideo =document.querySelector("#index-video");
    const movieCards = document.querySelectorAll(".card");

    // console.log(movieCards);
    movieCards.forEach((movieCard , index)=>{
        // console.log(index);
        movieCard.addEventListener("click",()=>{
            const trailer = movieCard.getAttribute("data-video");
            // console.log(selectedMovie);
            if(trailer){
                indexVideo.src = `video/${trailer}`;
            }
            if(trailer == ""){
                indexVideo.src = `video/johnwick.webm`;
            }

            selectedMovie = data[index];
            const content = document.querySelector(".content");
            content.innerHTML = `
            <h1 id="title">${selectedMovie.name}</h1>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quos delectus dolore quibusdam alias a repellendus vel voluptate unde velit inventore, maiores rerum corporis, sequi soluta omnis aspernatur corrupti voluptatibus maxime!</p>
            <div class="details">
                <h6>A Netflix Original Film</h6>
                <h6 id="gen">${selectedMovie.genre}</h6>
                <h6>${selectedMovie.date}</h6>
                <h6 id="rate"><span>IMDB</span><i class="bi bi-star-fill"></i>${selectedMovie.imdb}</h6>
            </div>
            <div class="btns">
                <a href="#" id="play">Play<i class="bi bi-pause-fill"></i></a>
                <a href="#" id="download_main"><i class="bi bi-cloud-arrow-down-fill"></i></a>
            </div>
            `;

            videoIndir();
            videoOynat();
        })
    })
}



