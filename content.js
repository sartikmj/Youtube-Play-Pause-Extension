
console.log("NEXUS initialized!");


// ==========================================
// 1. TRACKING VARIABLES
// ==========================================

let video = null;

let pausedByExtension = false;

let wasPlaying = false;

let isEnabled = true;


// ==========================================
// 2. FIND CURRENT VIDEO
// ==========================================

function findVideo() {

    const currentVideo = document.querySelector("video");

    if (currentVideo && currentVideo !== video) {

        video = currentVideo;

        pausedByExtension = false;

        wasPlaying = false;

        console.log("NEXUS detected a new video!");

    }

}


// ==========================================
// 3. CHECK BROWSER STATE
// ==========================================

function checkBrowserState() {

    if (!isEnabled) return;

    if (!video || !video.isConnected) {

        findVideo();

    }

    if (!video) return;


    const shouldPause =
        document.visibilityState === "hidden" ||
        !document.hasFocus();


    // Browser is hidden or unfocused

    if (shouldPause) {

        if (!video.paused) {

            wasPlaying = true;

            pausedByExtension = true;

            video.pause();

            console.log("NEXUS paused the video!");

        }

    }


    // Browser is visible and focused

    else {

        if (pausedByExtension && wasPlaying) {

            video.play()

                .then(() => {

                    console.log("NEXUS resumed playback!");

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


// ==========================================
// 4. LISTEN FOR BROWSER EVENTS
// ==========================================

document.addEventListener(
    "visibilitychange",
    checkBrowserState
);

window.addEventListener(
    "blur",
    checkBrowserState
);

window.addEventListener(
    "focus",
    checkBrowserState
);


// ==========================================
// 5. DETECT YOUTUBE VIDEO CHANGES
// ==========================================

const observer = new MutationObserver(() => {

    const currentVideo = document.querySelector("video");

    if (currentVideo !== video) {

        findVideo();

    }

});


observer.observe(document.documentElement, {

    childList: true,

    subtree: true

});


// ==========================================
// 6. LISTEN FOR SETTING CHANGES
// ==========================================

chrome.storage.onChanged.addListener((changes, areaName) => {

    if (areaName !== "local") return;

    if (!changes.enabled) return;


    isEnabled = changes.enabled.newValue;

    console.log("NEXUS automation:", isEnabled);


    // If disabled, restore playback if NEXUS
    // had previously paused the video.

    if (!isEnabled) {

        if (pausedByExtension && wasPlaying && video) {

            video.play().catch((error) => {

                console.log("Could not resume video:", error);

            });

        }

        pausedByExtension = false;

        wasPlaying = false;

    }

    else {

        checkBrowserState();

    }

});


// ==========================================
// 7. INITIALIZE SETTINGS
// ==========================================

async function initializeNexus() {

    try {

        const settings = await chrome.storage.local.get({
            enabled: true
        });

        isEnabled = settings.enabled;

        findVideo();

        console.log("NEXUS automation status:", isEnabled);

        if (isEnabled) {

            checkBrowserState();

        }

    }

    catch (error) {

        console.error("NEXUS initialization error:", error);

    }

}


initializeNexus();

console.log("NEXUS is ready!");
