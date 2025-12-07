window.onload = function () {
  let currentSongIndex = 0;
  const audio = new Audio();

  const songs = [
    {
      title: "Mockingbird",
      file: "songs/Mockingbird.mp3",
      image: "images/song1.jpg"
    },
    {
      title: "Save Your Tears",
      file: "songs/Save your tears.mp3",
      image: "images/song2.jpg"
    },
    {
      title: "Senorita",
      file: "songs/Senorita.mp3",
      image: "images/song3.jpg"
    },
    {
      title: "Treat You Better",
      file: "songs/Treat You Better.mp3",
      image: "images/song4.jpg"
    },
    {
      title: "We Don't Talk Anymore",
      file: "songs/We dont talk anymore.mp3",
      image: "images/song5.jpg"
    }
  ];

  const songTitle = document.getElementById("songTitle");
  const songImage = document.getElementById("songImage");
  const playPauseBtn = document.querySelector("#playpausebtn img");
  const muteBtn = document.querySelector("#mutebtn img");
  const volumeSlider = document.getElementById("volumeslider");

  const progressBar = document.getElementById("progressBar");
  const currentTimeDisplay = document.getElementById("currentTime");
  const totalDurationDisplay = document.getElementById("totalDuration");

  // Format time as mm:ss
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" + secs : secs}`;
  }

  function playSong(index) {
    if (index < 0) index = songs.length - 1;
    if (index >= songs.length) index = 0;

    currentSongIndex = index;
    const song = songs[index];

    audio.src = song.file;
    audio.play();

    songTitle.textContent = song.title;
    songImage.src = song.image;
    playPauseBtn.src = "pause.svg";
  }

  function setupControls() {
    document.getElementById("playpausebtn").addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        playPauseBtn.src = "pause.svg";
      } else {
        audio.pause();
        playPauseBtn.src = "play.svg";
      }
    });

    document.getElementById("prevbtn").addEventListener("click", () => {
      playSong(currentSongIndex - 1);
    });

    document.getElementById("nextbtn").addEventListener("click", () => {
      playSong(currentSongIndex + 1);
    });

    document.getElementById("mutebtn").addEventListener("click", () => {
      audio.muted = !audio.muted;
      muteBtn.src = audio.muted ? "mute.svg" : "sound.svg";
    });

    volumeSlider.addEventListener("input", (e) => {
      audio.volume = e.target.value;
    });

    audio.addEventListener("ended", () => {
      playPauseBtn.src = "play.svg";
    });
  }

  function setupLibraryClicks() {
    const listItems = document.querySelectorAll(".library-songs li");
    listItems.forEach((item) => {
      item.addEventListener("click", () => {
        const index = parseInt(item.getAttribute("data-index"));
        playSong(index);
      });
    });
  }

  function setupPlaylistBanner() {
    const banner = document.getElementById("banner");
    playlistCard.addEventListener("click", () => {
      playSong(0); // Play first song
    });
  }

  // Duration slider update
  audio.addEventListener("loadedmetadata", () => {
    progressBar.max = audio.duration;
    totalDurationDisplay.textContent = formatTime(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    progressBar.value = audio.currentTime;
    currentTimeDisplay.textContent = formatTime(audio.currentTime);
  });

  progressBar.addEventListener("input", () => {
    audio.currentTime = progressBar.value;
  });

  function main() {
    setupControls();
    setupLibraryClicks();
    setupPlaylistBanner();
  }

  main();
};
