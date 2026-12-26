
console.log("YouTube Auto Pause & Play initialized!");

// Track the current video element
let video = null;

// Track whether our extension paused the video
let pausedByExtension = false;

// Track whether the video was playing before losing focus
let wasPlaying = false;


// Find the current YouTube video element
function findVideo() {

    const currentVideo = document.querySelector("video");

    if (currentVideo && currentVideo !== video) { // checking if its a new video or old one

        video = currentVideo;

        // Reset tracking for a newly loaded video
        pausedByExtension = false;
        wasPlaying = false;

        console.log("YouTube video element detected!");

    }
}


// Check whether YouTube is currently visible and focused
function checkBrowserState() {

    if (!video || !video.isConnected) {
        findVideo();
    }

    if (!video) return;

    const shouldPause =
        document.visibilityState === "hidden" ||
        !document.hasFocus();


    // YouTube is hidden or has lost focus
    if (shouldPause) {

        // Pause only if the video is currently playing
        if (!video.paused) {

            wasPlaying = true;
            pausedByExtension = true;

            video.pause();

            console.log("Video paused by extension!");

        }

    }

    // YouTube is visible and focused
    else {

        // Resume only if our extension paused it
        if (pausedByExtension && wasPlaying) {

            video.play()
                .then(() => {

                    console.log("Video resumed successfully!");

                })
                .catch((error) => {

                    console.log("Could not resume video:", error);

                })
                .finally(() => {

                    pausedByExtension = false;
                    wasPlaying = false;

                });

        }

    }

}


// Listen for tab visibility changes
document.addEventListener("visibilitychange", checkBrowserState);


// Listen for browser window focus changes
window.addEventListener("blur", checkBrowserState);
window.addEventListener("focus", checkBrowserState);


// Detect when YouTube dynamically replaces its video element
const observer = new MutationObserver(() => {

    const currentVideo = document.querySelector("video");

    if (currentVideo !== video) {

        findVideo();

    }

});


// Observe changes in the webpage
observer.observe(document.documentElement, {

    childList: true,
    subtree: true

});


// Initial video detection
findVideo();

console.log("Auto Pause & Play is ready!");
