console.log("Youtube Auto Play Pause Extension Loaded");

const video = document.querySelector("video");

// check if the video element exists on the page
if(video){
    console.log("Youtube video found !");

    // Display the current playback state of the video
    console.log("is video paused ?", video.paused);

    // to check tab visibility change and pause or play the video accordingly
    document.addEventListener("visibilitychange", () => {

        if(document.visibilityState === "hidden"){
            console.log("Youtube tab is hidden!");
        }
        else {
            console.log("Youtube tab is visible!");
        }

    });

    // to check window focus change and pause or play the video accordingly
    window.addEventListener("blur", () => {

        console.log("browser lost focus.");

    });

    window.addEventListener("focus", ()=>{
    
        console.log("Browser gained focus!");
    
    });

} else {
    console.log("No Youtube video found !");
}