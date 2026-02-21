document.addEventListener("DOMContentLoaded", function () {
  let shuffle = document.querySelector(".shuffle");
  let repeat = document.querySelector(".repeat");
  let volumeSlider = document.querySelector(".volume-slider");
  let volumeIcon = document.querySelector(".volume-icon");

  let shuffleOn = false;
  let repeatOn = false;

  if (shuffle) {
    shuffle.addEventListener("click", function () {
      shuffleOn = !shuffleOn;
      e;

      if (shuffleOn) {
        shuffle.style.color = "#2bc5b4";
      } else {
        shuffle.style.color = "#555";
      }
    });
  }

  if (repeat) {
    repeat.addEventListener("click", function () {
      repeatOn = !repeatOn;

      if (repeatOn) {
        repeat.style.color = "#2bc5b4";
      } else {
        repeat.style.color = "#555";
      }
    });
  }

  if (volumeSlider && volumeIcon) {
    volumeSlider.addEventListener("input", function () {
      let vol = volumeSlider.value;

      // Change icon a little bit
      if (vol == 0) {
        volumeIcon.className = "fa-solid fa-volume-mute volume-icon";
      } else if (vol < 35) {
        volumeIcon.className = "fa-solid fa-volume-off volume-icon";
      } else if (vol < 70) {
        volumeIcon.className = "fa-solid fa-volume-down volume-icon";
      } else {
        volumeIcon.className = "fa-solid fa-volume-high volume-icon";
      }
    });
  }

  let playPauseBtn = document.querySelector(".play-pause");
  let playIcon = document.querySelector(".play-icon");
  let pauseIcon = document.querySelector(".pause-icon");

  let isPlaying = false;

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", function () {
      isPlaying = !isPlaying;

      if (isPlaying) {
        playIcon.style.display = "none";
        pauseIcon.style.display = "inline-block";
        console.log("▶ Playing");
      } else {
        
        playIcon.style.display = "inline-block";
        pauseIcon.style.display = "none";
        console.log("⏸ Paused");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    let radioCards = document.querySelectorAll(".radio-station .songs-card");

    radioCards.forEach(function (card) {
      let img = card.querySelector(".radio-image");

      if (img) {
        card.addEventListener("mouseenter", function () {
          img.style.animation = "spin 8s linear infinite";
        });

        card.addEventListener("mouseleave", function () {
          img.style.animation = "none";
          img.style.transform = "rotate(0deg)";
        });
      }
    });
  });
});
