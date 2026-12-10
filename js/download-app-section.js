/* =========================================================
   DIGITALMAFA APP DOWNLOAD - DEVICE DETECTION
   Change the URLs below when you publish a new app version.
   ========================================================= */

const DIGITALMAFA_APP_DOWNLOADS = {
    androidApk: "https://github.com/digitalmafa/digitalmafa.github.io/releases/download/v.1.0.0/DigitalMAFA.apk",
    windowsExe: "https://github.com/digitalmafa/digitalmafa.github.io/releases/download/v1.0.0/DigitalMAFA.exe"
};

function setupDigitalMafaAppDownload() {
    const card = document.getElementById("dmAppDownloadCard");
    if (!card) return;

    const icon = document.getElementById("dmAppDeviceIcon");
    const label = document.getElementById("dmAppDeviceLabel");
    const title = document.getElementById("dmAppDeviceTitle");
    const note = document.getElementById("dmAppDeviceNote");
    const button = document.getElementById("dmAppDownloadButton");
    const buttonText = document.getElementById("dmAppButtonText");
    const help = document.getElementById("dmAppDownloadHelp");

    // Detect phones/tablets by user-agent AND screen width.
    // The screen-width check also works in desktop browser mobile preview
    // when DevTools keeps the desktop user-agent active.
    const userAgent = navigator.userAgent || "";
    const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent);
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    const isAndroid = /Android/i.test(userAgent) || (isSmallScreen && !isAppleMobile);
    const isMobile = isAndroid || isAppleMobile || /Mobile/i.test(userAgent);

    if (isAndroid) {
        // Android phones/tablets receive the APK option.
        icon.innerHTML = '<i class="fa-brands fa-android"></i>';
        label.textContent = "ANDROID VERSION";
        title.textContent = "Download for Android";
        note.textContent = "APK file · Android installation required";
        button.href = DIGITALMAFA_APP_DOWNLOADS.androidApk;
        buttonText.textContent = "Download APK";
        button.setAttribute("download", "DigitalMAFA.apk");
        help.innerHTML = 'If installation is blocked, allow installation from this source in your Android settings.';
    } else if (isAppleMobile) {
        // APK files cannot be installed on iPhone or iPad.
        icon.innerHTML = '<i class="fa-brands fa-apple"></i>';
        label.textContent = "MOBILE VERSION";
        title.textContent = "iPhone version not available";
        note.textContent = "The Android APK cannot be installed on iPhone or iPad.";
        button.href = "download.html";
        buttonText.textContent = "Visit download page";
        button.classList.add("is-unavailable");
        help.innerHTML = 'For now, open <a href="https://digitalmafa.github.io">DigitalMAFA in your browser</a>.';
    } else if (isMobile) {
        // Other mobile devices are directed to the download page.
        icon.innerHTML = '<i class="fa-solid fa-mobile-screen-button"></i>';
        label.textContent = "MOBILE VERSION";
        title.textContent = "Check app availability";
        note.textContent = "Choose the compatible app version on our download page.";
        button.href = "download.html";
        buttonText.textContent = "View downloads";
    } else {
        // Desktop and laptop visitors receive the Windows EXE option.
        icon.innerHTML = '<i class="fa-brands fa-windows"></i>';
        label.textContent = "DESKTOP VERSION";
        title.textContent = "Download for Windows";
        note.textContent = "Windows installer · EXE file";
        button.href = DIGITALMAFA_APP_DOWNLOADS.windowsExe;
        buttonText.textContent = "Download .EXE";
        button.setAttribute("download", "DigitalMAFA.exe");
        help.innerHTML = 'Windows desktop app. You can also <a href="download.html">visit the download page</a>.';
    }
}

document.addEventListener("DOMContentLoaded", setupDigitalMafaAppDownload);

/* END DIGITALMAFA APP DOWNLOAD SCRIPT */
