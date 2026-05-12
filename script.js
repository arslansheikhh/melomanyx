const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const results = document.getElementById("results");
const homeBtn = document.getElementById("homeBtn");

const moods = {

    lonely: [

        {
            title: "Heather",
            artist: "Conan Gray"
        },

        {
            title: "K.",
            artist: "Cigarettes After Sex"
        },

        {
            title: "All I Want",
            artist: "Kodaline"
        },

        {
            title: "Bubble Gum",
            artist: "Clairo"
        },

        {
            title: "Cry",
            artist: "Cigarettes After Sex"
        },

        {
            title: "No Surprises",
            artist: "Radiohead"
        },

        {
            title: "everything i wanted",
            artist: "Billie Eilish"
        },

        {
            title: "Asleep Amond Endives",
            artist: "Ichiko Aoba"
        },

        {
            title: "M.",
            artist: "Anil Emre Daldal"
        },

        {
            title: "She Likes Another Boy",
            artist: "Oscar Lang"
        }

    ],

    heartbroken: [

        {
            title: "Strangers",
            artist: "Mercer Henderson"
        },

        {
            title: "Traitor",
            artist: "Olivia Rodrigo"
        },

        {
            title: "Let Her Go",
            artist: "Passenger"
        },

        {
            title: "First Love/Late Spring",
            artist: "Mitski"
        },

        {
            title: "I Can't Handle Change",
            artist: "Roar"
        },

        {
            title: "Mr. Loverman",
            artist: "Rick Montgomery"
        },

        {
            title: "I Love You So",
            artist:"The Walters"
        },

        {
            title: "Let Down",
            artist:"Radiohead"
        },

        {
            title: "The Winner Takes It All",
            artist: "ABBA"
        },

        {
            title: "The Cut That Always Bleeds",
            artist: "Conan Gray"
        },
    ],

    latenight: [

        {
            title: "Hardest To Love",
            artist: "The Weeknd"
        },

        {
            title: "F*****g Fans",
            artist: "Drake"
        },

        {
            title: "Stars Above",
            artist: "Sweet93"
        },

        {
            title: "I'm God",
            artist: "Clams Casino"
        },

        {
            title:"Lovin",
            artist: "Che Ecru"
        },

        {
            title: "Jaded",
            artist: "Drake"
        },

        {
            title: "In This Darkness",
            artist: "Clara La San"
        },

        {
            title: "Paper Soldier",
            artist: "Brent Faiyaz"
        },

        {
            title: "Hours In Silence",
            artist: "Drake"
        },

        {
            title: "We Still Don't Trust You",
            artist: "Future"
        }

    ],

    dreamy: [

        {
            title: "Space Song",
            artist: "Beach House"
        },

        {
            title: "Summertime Sadness",
            artist: "Lana Del Rey"
        },

        {
            title: "My Love Mine All Mine",
            artist: "Mitski"
        },

        {
            title: "Teenage Dream",
            artist: "Stephen Dawaes"
        },

        {
            title: "Runaway",
            artist: "AURORA"
        },

        {
            title: "Good Looking",
            artist: "Suki Waterhouse"
        },

        {
            title: "A New Kind Of Love - Demo",
            artist: "Frou Frou"
        },

        {
            title: "Can I Call You Tonight",
            artist: "Dayglow"
        },

        {
            title: "I Smoked Away My Brain",
            artist: "A$AP Rocky"
        },

        {
            title: "Mona Lisa",
            artist: "Miharu Koshi"
        }

    ],

    rage: [

        {
            title: "712 PM",
            artist: "Future"
        },

        {
            title: "Beno!",
            artist: "Playboi Carti"
        },

        {
            title: "Flawless",
            artist: "Yeat"
        },

        {
            title: "Miss The Rage",
            artist: "Trippie Red"
        },

        {
            title: "Flex Up",
            artist: "Lil Yachty"
        },

        {
            title: "Flooded The Face",
            artist: "Lil Uzi Vert"
        },

        {
            title: "Uzi Work",
            artist: "HXG"
        },

        {
            title: "Daylight",
            artist: "Drake"
        },

        {
            title: "Bubbly",
            artist: "Young Thug"
        },

        {
            title: "I Serve The Bass",
            artist: "Future"
        }

    ],

    hype: [

        {
            title: "FRANCHISE",
            artist: "Travis Scott"
        },

        {
            title: "Too Comfortable",
            artist: "Future"
        },

        {
            title: "New Patek",
            artist: "Lil Uzi Vert"
        },

        {
            title: "Posted With Demons",
            artist: "Future"
        },

        {
            title: "Fly Shit Only",
            artist: "Future"
        },

        {
            title: "Fell In Luv",
            artist: "Playboi Carti"
        },

        {
            title: "Live Off My Closet",
            artist: "Lil Baby"
        },

        {
            title: "AHHH HA",
            artist: "Lil Durk"
        },

        {
            title: "Sauce It Up",
            artist: "Lil Uzi Vert"
        },

        {
            title: "NOKIA",
            artist: "Drake"
        }

    ],

    happy: [

        {
            title: "American Boy",
            artist: "Estelle"
        },

        {
            title: "Make You Mine",
            artist: "PUBLIC"
        },

        {
            title: "SNAP",
            artist: "Rosa Linn"
        },

        {
            title: "Flashing Lights",
            artist: "Kanye West"
        },

        {
            title: "Kiss Me Thru The Phone",
            artist: "Soulja Boy"
        },

        {
            title: "Last Friday Night",
            artist: "Katy Perry"
        },

        {
            title: "Up 'N Da Club",
            artist: "2nd II None"
        },

        {
            title: "Cupid",
            artist: "FIFTY FIFTY"
        },

        {
            title: "Mayonaka na Door-stay with me",
            artist: "Miki Matsubara"
        },

        {
            title: "Night Changes",
            artist: "One Direction"
        }

    ],

    love: [

        {
            title: "Best Part",
            artist: "Daniel Caesar"
        },

        {
            title: "Snooze",
            artist: "SZA"
        },

        {
            title: "Dark Red",
            artist: "Steve Lacy"
        },

        {
            title: "Steal My Girl",
            artist: "One Direction"
        },
        
        {
            title: "Perfect",
            artist: "Ed Sheeran"
        },

        {
            title: "Until I Found You",
            artist: "Stephen Sanchez"
        },

        {
            title: "fall at the same time",
            artist: "aldn"
        },

        {
            title: "Lovers Rock",
            artist: "TV Girl"
        },

        {
            title: "Dandelions",
            artist: "Ruth B."
        },

        {
            title: "we fell in love in october",
            artist: "girl in red"        
        }

    ]

};

const apiKey = "a75e82f139msh2ca5bec30324b1ap172eaajsn70ee03b75ca6";

const buttons = document.querySelectorAll(".moods button");


buttons.forEach((button) => {

    

    button.addEventListener("click", async () => {

        buttons.forEach((btn) => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

        const mood =
        button.dataset.mood;

        const selectedSongs =
        moods[mood];

        results.innerHTML = `
            <div class="loader"></div>
        `;

        let cardsHTML = "";

       const promises = selectedSongs.map(async (selectedSong) => {

    const query =
    selectedSong.title +
    " " +
    selectedSong.artist;

    const url =
    "https://deezerdevs-deezer.p.rapidapi.com/search?q=" + query;

    try{

        const response =
        await fetch(url, {

            method: "GET",

            headers: {

                "X-RapidAPI-Key":
                "a75e82f139msh2ca5bec30324b1ap172eaajsn70ee03b75ca6",

                "X-RapidAPI-Host":
                "deezerdevs-deezer.p.rapidapi.com"

            }

        });

        const data =
        await response.json();

        const song =
        data.data[0];

        if(song){

            return `

                <div class="song-card">

                    <img src="${song.album.cover_big}" />

                    <div class="song-info">

                        <h2>${song.title}</h2>

                        <p>${song.artist.name}</p>

                        <audio src="${song.preview}"></audio>

<div class="custom-player">

    <button class="play-btn">

        ▶

    </button>

    <div class="progress-container">

        <div class="progress"></div>

    </div>

    <div class="volume-wrapper">

    <button class="volume-btn">

        &#128266;

    </button>

    <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value="1"
        class="volume-slider"
    >

</div>

    <span class="time">

        0:00

    </span>

</div>

                    </div>

                </div>

            `;

        }

    }

    catch(error){

        console.log(error);

    }

});

const cards =
await Promise.all(promises);

cardsHTML =
cards.join("");

        results.innerHTML = cardsHTML;

        window.scrollTo({

            top: results.offsetTop -220,

            behavior: "smooth"

        });

    });

});



searchBtn.addEventListener("click", async () => {

    const query =
    searchInput.value.trim();

    if(query === "") return;

    results.innerHTML = `
    <div class= "loader"></div>
    `;

    results.scrollIntoView({
        behavior: "smooth"
    });



    const url =
    "https://deezerdevs-deezer.p.rapidapi.com/search?q=" + query;

    try{

        const response =
        await fetch(url, {

            method: "GET",

            headers: {

                "X-RapidAPI-Key": "a75e82f139msh2ca5bec30324b1ap172eaajsn70ee03b75ca6",

                "X-RapidAPI-Host":
                "deezerdevs-deezer.p.rapidapi.com"

            }

        });

        const data =
        await response.json();

        results.innerHTML = "";

        data.data.slice(0,6).forEach((song) => {

            const card =
            document.createElement("div");

            card.classList.add("song-card");

            card.innerHTML = `

                <img src="${song.album.cover_big}" />

                <div class="song-info">

                    <h2>${song.title}</h2>

                    <p>${song.artist.name}</p>

                    <audio src="${song.preview}"></audio>

<div class="custom-player">

    <button class="play-btn">

        ▶

    </button>

    <div class="progress-container">

        <div class="progress"></div>

    </div>

    <div class="volume-wrapper">

        <button class="volume-btn">

            &#128266;

        </button>

        <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value="1"
            class="volume-slider"
        >

    </div>

    <span class="time">

        0:00

    </span>

</div>
                </div>

            `;

            results.appendChild(card);

        });

    }

    catch(error){

        console.log(error);

        results.innerHTML =
        "Something went wrong.";

    }

});

searchInput.addEventListener("keypress",(event)=>{
    if (event.key === "Enter"){
        searchBtn.click();
    }
});

document.addEventListener("click", (event) => {

    if(event.target.classList.contains("play-btn")){

        const button =
        event.target;

        const player =
        button.closest(".custom-player");

        const card =
        button.closest(".song-card");

        const audio =
        card.querySelector("audio");

        const allAudios =
        document.querySelectorAll("audio");

        allAudios.forEach((song) => {

            if(song !== audio){

                song.pause();

                const otherCard =
                song.closest(".song-card");

                const otherBtn =
                otherCard.querySelector(".play-btn");

                otherBtn.textContent = "▶";

            }

        });

        if(audio.paused){

            audio.play();

            audio.addEventListener("timeupdate", () => {

            audio.addEventListener("ended",()=>{
                button.textContent = "▶︎";
            });

            

    const progress =
    card.querySelector(".progress");

    const percent =
    (audio.currentTime / audio.duration) * 100;

    progress.style.width =
    percent + "%";

    const time =
    card.querySelector(".time");

    const minutes =
    Math.floor(audio.currentTime / 60);

    let seconds =
    Math.floor(audio.currentTime % 60);

    if(seconds < 10){

        seconds = "0" + seconds;

    }

    time.textContent =
    minutes + ":" + seconds;

});

            button.textContent = "❚❚";

        }

        else{

            audio.pause();

            button.textContent = "▶";

        }

    }

});

document.addEventListener("click", (event) => {

    if(event.target.classList.contains("progress-container")){

        const container =
        event.target;

        const card =
        container.closest(".song-card");

        const audio =
        card.querySelector("audio");

        const clickX =
        event.offsetX;

        const width =
        container.clientWidth;

        const duration =
        audio.duration;

        audio.currentTime =
        (clickX / width) * duration;

    }

});

document.addEventListener("input", (event) => {

    if(event.target.classList.contains("volume-slider")){

        const slider =
        event.target;

        const card =
        slider.closest(".song-card");

        const audio =
        card.querySelector("audio");

        audio.volume =
        slider.value;

    }

});

homeBtn.addEventListener("click",()=>{
    results.innerHTML ="";
    
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});