// Get the popup and the elements inside it.
const dialog = document.getElementById("mediaDialog");
const playerArea = document.getElementById("playerArea");
const dialogTitle = document.getElementById("dialogTitle");
const closeButton = document.getElementById("closeDialog");

// Find every clickable audio/video word in the table.
document.querySelectorAll(".media-word").forEach((button) => {
  button.addEventListener("click", () => {
    // Read the media type and file location from the clicked button.
    const mediaType = button.dataset.type;
    const mediaSource = button.dataset.src;

    // Stop and remove any previous player before adding a new one.
    stopCurrentMedia();
    playerArea.replaceChildren();

    // Create either an <audio> element or a <video> element.
    const player = document.createElement(mediaType);
    player.src = mediaSource;
    player.controls = true;  // Shows play, pause, volume, and other controls.
    player.autoplay = true;  // Attempts to start playback automatically.
    player.preload = "auto";

    if (mediaType === "video") {
      player.playsInline = true;

      // Video uses a centered popup. Its native controls include Fullscreen.
      dialog.classList.remove("audio-popup");
      dialog.classList.add("video-popup");
    } else {
      // Audio uses a smaller popup near the bottom of the screen.
      dialog.classList.remove("video-popup");
      dialog.classList.add("audio-popup");
    }

    // Use the clickable word as the popup heading.
    dialogTitle.textContent = button.textContent;

    // Put the player inside the popup.
    playerArea.appendChild(player);

    // Display the popup.
    if (!dialog.open) {
      dialog.showModal();
    }

    // Ask the browser to start playing. Some browsers may block autoplay;
    // if that happens, the user can press Play using the visible controls.
    const playAttempt = player.play();
    if (playAttempt !== undefined) {
      playAttempt.catch(() => {
        console.log("Autoplay was blocked. Press Play in the media controls.");
      });
    }
  });
});

// Stop playback and clear the player when the popup is closed.
function stopCurrentMedia() {
  const currentPlayer = playerArea.querySelector("audio, video");

  if (currentPlayer) {
    currentPlayer.pause();
    currentPlayer.removeAttribute("src");
    currentPlayer.load();
  }
}

// Close button in the popup.
closeButton.addEventListener("click", () => {
  stopCurrentMedia();
  playerArea.replaceChildren();
  dialog.close();
});

// Also close the popup if the user clicks the dark area outside it.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    stopCurrentMedia();
    playerArea.replaceChildren();
    dialog.close();
  }
});

// Safety cleanup if the dialog is closed by another browser action.
dialog.addEventListener("close", () => {
  stopCurrentMedia();
});
