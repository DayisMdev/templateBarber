const video = document.getElementById("bg-video");

video.muted = true;
video.volume = 0;

window.addEventListener("load", async () => {
    try {
        await video.play();
        console.log("Autoplay OK");
    } catch(err) {
        console.error(err);
    }
});