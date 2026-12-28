// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const toggleSwitch = document.getElementById('toggleSwitch');

const statusTitle = document.getElementById('statusTitle');

const statusDescription = document.getElementById('statusDescription');

const statusIndicator = document.getElementById('statusIndicator');

// ==========================================
// 2. UPDATE THE INTERFACE
// ==========================================

function updateInterface(isEnabled) {
    
    toggleSwitch.checked = isEnabled;

    if (isEnabled) {
        
        statusTitle.textContent = "Automation Active";

        statusDescription.textContent = 
        "NEXUS is monitoring your YouTube activity.";

        statusIndicator.style.backgroundColor = "green";

        statusIndicator.style.boxShadow = "0 0 10px #34D399";

    }

    else {

        statusTitle.textContent = "Automation Disabled";

        statusDescription.textContent =
            "Automatic playback control is turned off.";

        statusIndicator.style.backgroundColor = "#777B8C";

        statusIndicator.style.boxShadow = "none";

    }

}

// ==========================================
// 3. LOAD SAVED SETTINGS
// ==========================================

async function loadSettings() {

    try {

        const settings = await chrome.storage.local.get({
            enabled: true
        });

        updateInterface(settings.enabled);

    }

    catch (error) {

        console.error("Could not load settings:", error);

        statusTitle.textContent = "Settings Error";

        statusDescription.textContent =
            "Unable to load extension settings.";

    }

}

// ==========================================
// 4. HANDLE TOGGLE CHANGES
// ==========================================

toggleSwitch.addEventListener("change", async () => {

    const isEnabled = toggleSwitch.checked;

    try {

        await chrome.storage.local.set({
            enabled: isEnabled
        });

        updateInterface(isEnabled);

    }

    catch (error) {

        console.error("Could not save settings:", error);

        statusTitle.textContent = "Save Failed";

        statusDescription.textContent =
            "Could not update your settings.";

        await loadSettings();

    }

});

// ==========================================
// 5. INITIALIZE POPUP
// ==========================================

loadSettings();