// To access singer , song name and image of the song
let songName = document.querySelector("#song-name")
let songSinger = document.querySelector("#song-singer")
let songImage = document.querySelector("#song-image")

// for controls access
let previous = document.querySelector("#previous")
let playPause = document.querySelector("#play-pause")
let next = document.querySelector("#next")

// for accessing volume icon mute or unmute
let volumeMute = document.querySelector("#volume-mute")

// for accessing volume range
let volumeRange = document.querySelector("#volume-range")
volumeRange.value = 70;

// for accessing song range
let songRange = document.querySelector("#song-duration")
songRange.value = 0;

// for hide and unhide music wave
let wave = document.querySelector("#wave")

// for accessing playlist menu
let playlistLogo = document.querySelector("#logo1")
let playlist = document.querySelector(".playlist")

// for accessing songs from menu
let playlistSong = document.querySelectorAll(".playlist-song")


let main = document.querySelector("main")


let index = 0;
let playingSong = false;

let track = document.createElement("audio")

let songs = [
    {
        name: "Tum se hi",
        singer: "Mohit chauhan",
        path: "./songs/tumsehi.mp3",
        image: "./images/image1.jpg"
    },
    {
        name: "At Peace",
        singer: "Karan Aujla",
        path: "./songs/atpeace.mp3",
        image: "./images/image2.jpg"
    },
    {
        name: "Finding Her",
        singer: "Kushagra",
        path: "./songs/findingher.mp3",
        image: "./images/image3.jpg"
    },
    {
        name: "Afsos",
        singer: "Anuv Jain",
        path: "./songs/afsos.mp3",
        image: "./images/image4.jpg"
    },
    {
        name: "No MIDMAN",
        singer: "Navaan Sandhu",
        path: "./songs/NoMidman.mp3",
        image: "./images/image5.jpg"
    },
    {
        name: "Backlash",
        singer: "Prem Dhillon",
        path: "./songs/backlash.mp3",
        image: "./images/image6.jpeg"
    },
    {
        name: "Khaab",
        singer: "Akhil",
        path: "./songs/khaab.mp3",
        image: "./images/image7.jpeg"
    },
    {
        name: "Dhun",
        singer: "Tanishk Bagchi",
        path: "./songs/dhun.mp3",
        image: "./images/image8.jpeg"
    },
    {
        name: "Heer",
        singer: "Haider Ali",
        path: "./songs/heer.mp3",
        image: "./images/image9.jpeg"
    },
    {
        name: "Wavy",
        singer: "Karan Aujla",
        path: "./songs/wavy.mp3",
        image: "./images/image10.jpeg"
    }
]

function loadTrack(index) {
    track.src = songs[index].path;
    songName.innerHTML = songs[index].name;
    songSinger.innerHTML = songs[index].singer;
    songImage.style = `background-image: url(${songs[index].image});`

    volume()
    setInterval(() => {
        songRange.value = 0;
        songRange.max = track.duration;
        songRange.value = track.currentTime;
    }, 1000)
    track.load()
    track.loop = true;
}

loadTrack(index);

function previousSong() {
    if (index) {
        index--
        loadTrack(index)
        playSong()
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    } else {
        index = 9
        loadTrack(index)
        playSong()
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    }
}

function playPauseSong() {
    if (playingSong == false) {
        playSong();
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    } else {
        pauseSong();
        wave.classList.remove("unhide")
        wave.classList.add("hide")
    }
}

function playSong() {
    track.play();
    playingSong = true;
    playPause.src = "./images/pause.png"
}

function pauseSong() {
    track.pause();
    playingSong = false;
    playPause.src = "./images/play.png"
}

function nextSong() {
    if (index < songs.length - 1) {
        index++
        loadTrack(index)
        playSong()
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    } else {
        index = 0;
        loadTrack(index)
        playSong()
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    }
}

function volumeMuteSong() {
    track.muted = !track.muted // flip between true and false

    if (track.muted) {
        volumeMute.src = "./images/mute.png";
        volumeRange.value = 0
    } else {
        volumeMute.src = "./images/volume.png";
        volumeRange.value = 80

    }
}

function volume() {
    track.volume = volumeRange.value / 100
    if (track.volume) {
        volumeMute.src = "./images/volume.png";
    } else {
        volumeMute.src = "./images/mute.png";
    }
}


function song() {
    track.currentTime = songRange.value
}


let playlistMenu = false;

function showMenu() {
    if (playlistMenu == false) {
        playlistMenu = true;
        playlist.classList.add("playlist-active")
        playlist.classList.remove("playlist")
        playlistLogo.src = "./images/logoCross.png"
    } else {
        playlistMenu = false;
        playlist.classList.add("playlist")
        playlist.classList.remove("playlist-active")
        playlistLogo.src = "./images/logo1.png"
    }

    // playlist.classList.toggle("playlist-active")
}

playlistSong.forEach((song, index) => {
    song.addEventListener("click", () => {
        loadTrack(index);
        playSong()
        playlist.classList.add("playlist")
        playlist.classList.remove("playlist-active")
        playlistLogo.src = "./images/logo1.png"
        wave.classList.remove("hide")
        wave.classList.add("unhide")
    })
})


main.addEventListener("click", () => {
    playlistMenu = false;
    playlist.classList.add("playlist")
    playlist.classList.remove("playlist-active")
    playlistLogo.src = "./images/logo1.png"
})


playlistLogo.addEventListener("click", showMenu)
volumeMute.addEventListener("click", volumeMuteSong)
volumeRange.addEventListener("input", volume)
songRange.addEventListener("change", song)
previous.addEventListener("click", previousSong)
playPause.addEventListener("click", playPauseSong)
next.addEventListener("click", nextSong)
