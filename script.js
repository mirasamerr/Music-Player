const song = document.getElementById("song");
const playBtn = document.getElementById("pause");
const progress = document.getElementById("progress");
const backBtn = document.getElementById("back");
const forwardBtn = document.getElementById("front");


const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const songImg = document.getElementById("song-img");
const shuffleBtn = document.getElementById("shuffle");



playBtn.addEventListener("click", () => {
  if (song.paused == true) {
    song.play();
    playBtn.innerHTML = '<i class="fa-regular fa-circle-pause"></i>';
  } else {
    song.pause();
    playBtn.innerHTML = '<i class="fa-regular fa-circle-play"></i>';
  }
});


song.addEventListener("timeupdate", () => {
  const percent = (song.currentTime / song.duration) * 100;
  progress.value = percent || 0;
});

progress.addEventListener("input", () => {
  const newTime = (progress.value / 100) * song.duration;
  song.currentTime = newTime;
});

backBtn.addEventListener("click", () => {
  song.currentTime -= 30;
});

forwardBtn.addEventListener("click", () => {
  song.currentTime += 30; 
});

// Song list
const songs = [
  {
    title: "Piano Man",
    artist: "Billy Joel",
    src: "mp3/Billy_Joel_-_Piano_Man_1973_(mp3.pm).mp3",
    img: "images/Billy_Joel_Piano_Man_single.jpg"
  },
  {
    title: "Rajeen ya Hawa",
    artist: "Fairuz",
    src: "mp3/فيروز - راجعين يا هوى  Fairouz - Rajeen ya hawa.mp3",
    img: "images/fairuz.jpg"
  },
{
    title: "El Ayam",
    artist: "Wegz",
    src: "mp3/Wegz - El Ayam.mp3",
    img: "images/wegz.jpg"
  }
];

function loadSong(index) {
  const s = songs[index];

  song.src = s.src;
  songTitle.textContent = s.title;
  songArtist.textContent = s.artist;
  songImg.src = s.img;

  song.currentTime = 0;
  progress.value = 0;
}


let currentSongIndex = 0;
let isShuffling = false;

shuffleBtn.addEventListener("click", () => {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * songs.length);
  } while (randomIndex === currentSongIndex);

  currentSongIndex = randomIndex;

  loadSong(currentSongIndex);
  song.play();

  playBtn.innerHTML = '<i class="fa-regular fa-circle-pause"></i>';
});

loadSong(currentSongIndex);

