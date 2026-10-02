console.log("script.js is connected!");

const bioHeading = document.querySelector("#bio-heading");
console.log(bioHeading);

// YOUR FACT BUTTON
const factBtn = document.querySelector("#fact-btn");
const funFact = document.querySelector("#fun-fact");

if (factBtn && funFact) {
    factBtn.addEventListener("click", function () {
        funFact.style.display = "block";
    });
}


// YOUR MOVIE BUTTON
const movieBtn = document.querySelector("#movie-btn");
const favShow = document.querySelector("#fav-show");

if (movieBtn && favShow) {
    movieBtn.addEventListener("click", function () {
        favShow.style.display = "block";
    });
}

const skillPills = document.querySelectorAll(".skill-pill");

skillPills.forEach(function (pill) {
  pill.addEventListener("click", function () {
    const detail = pill.querySelector(".skill-detail");
    detail.style.display = "inline";
  });
});


const toggle = document.getElementById("dark-mode-toggle");

if (toggle) {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
        toggle.checked = true;
    } else {
        document.documentElement.classList.remove("dark");
        toggle.checked = false;
    }

    toggle.addEventListener("change", function () {

        if (toggle.checked) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }

    });

}

// DARK MODE CURSOR LIGHT RAY

const ribbonCanvas = document.createElement("canvas");
ribbonCanvas.id = "cursor-ribbon";
document.body.appendChild(ribbonCanvas);

const ribbonCtx = ribbonCanvas.getContext("2d");

let ribbonPoints = [];
let mouseX = 0;
let mouseY = 0;
let isMoving = false;
let stopTimer;

function resizeRibbon() {
    ribbonCanvas.width = window.innerWidth;
    ribbonCanvas.height = window.innerHeight;
}

resizeRibbon();
window.addEventListener("resize", resizeRibbon);

document.addEventListener("mousemove", function (event) {

    // Farther down-right from the cursor
    mouseX = event.clientX + 18;
    mouseY = event.clientY + 18;

    isMoving = true;

    clearTimeout(stopTimer);

    stopTimer = setTimeout(function () {
        isMoving = false;
    }, 80);

    ribbonPoints.push({
        x: mouseX,
        y: mouseY,
        life: 1
    });

    if (ribbonPoints.length > 20) {
        ribbonPoints.shift();
    }
});

function drawRibbon() {

    ribbonCtx.clearRect(
        0,
        0,
        ribbonCanvas.width,
        ribbonCanvas.height
    );

    if (
        document.documentElement.classList.contains("dark") &&
        ribbonPoints.length > 1
    ) {

        const fadeAmount = isMoving ? 0.03 : 0.12;

        for (let i = 0; i < ribbonPoints.length; i++) {
            ribbonPoints[i].life -= fadeAmount;
        }

        ribbonPoints = ribbonPoints.filter(
            point => point.life > 0
        );

        if (ribbonPoints.length > 1) {

            // Wide soft glow
            ribbonCtx.beginPath();

            ribbonCtx.moveTo(
                ribbonPoints[0].x,
                ribbonPoints[0].y
            );

            for (let i = 1; i < ribbonPoints.length; i++) {
                ribbonCtx.lineTo(
                    ribbonPoints[i].x,
                    ribbonPoints[i].y
                );
            }

            ribbonCtx.lineWidth = 14;
            ribbonCtx.lineCap = "round";
            ribbonCtx.lineJoin = "round";

            ribbonCtx.shadowBlur = 25;
            ribbonCtx.shadowColor = "#9b6cff";

            const glowGradient = ribbonCtx.createLinearGradient(
                ribbonPoints[0].x,
                ribbonPoints[0].y,
                ribbonPoints[ribbonPoints.length - 1].x,
                ribbonPoints[ribbonPoints.length - 1].y
            );

            glowGradient.addColorStop(0, "#00e5ff");
            glowGradient.addColorStop(0.35, "#6c63ff");
            glowGradient.addColorStop(0.7, "#b44cff");
            glowGradient.addColorStop(1, "#ff4fd8");

            ribbonCtx.strokeStyle = glowGradient;
            ribbonCtx.globalAlpha = 0.55;
            ribbonCtx.stroke();

            // Bright center
            ribbonCtx.beginPath();

            ribbonCtx.moveTo(
                ribbonPoints[0].x,
                ribbonPoints[0].y
            );

            for (let i = 1; i < ribbonPoints.length; i++) {
                ribbonCtx.lineTo(
                    ribbonPoints[i].x,
                    ribbonPoints[i].y
                );
            }

            ribbonCtx.lineWidth = 5;
            ribbonCtx.shadowBlur = 12;
            ribbonCtx.globalAlpha = 0.9;
            ribbonCtx.strokeStyle = "#ffffff";
            ribbonCtx.stroke();

            ribbonCtx.globalAlpha = 1;
            ribbonCtx.shadowBlur = 0;
        }
    }

    requestAnimationFrame(drawRibbon);
}

drawRibbon();

// SECRET COLOUR THEMES

const galaxyCode = "galaxy";
const infernoCode = "inferno";

let secretCode = "";


// LOAD SAVED THEME

const savedSecretTheme = localStorage.getItem("secretTheme");

if (savedSecretTheme === "galaxy") {
    document.documentElement.classList.add("galaxy-theme");
}

if (savedSecretTheme === "inferno") {
    document.documentElement.classList.add("inferno-theme");
}


// KEYBOARD SECRET CODES

document.addEventListener("keydown", function (event) {

    if (event.key.length !== 1) {
        return;
    }

    secretCode += event.key.toLowerCase();

    // Keep only enough letters for the longest code
    if (secretCode.length > infernoCode.length) {
        secretCode = secretCode.slice(-infernoCode.length);
    }


    // GALAXY

    if (secretCode.endsWith(galaxyCode)) {

        document.documentElement.classList.remove("inferno-theme");

        document.documentElement.classList.toggle("galaxy-theme");

        if (document.documentElement.classList.contains("galaxy-theme")) {
            localStorage.setItem("secretTheme", "galaxy");
        } else {
            localStorage.removeItem("secretTheme");
        }

        secretCode = "";
    }


    // INFERNO

    if (secretCode.endsWith(infernoCode)) {

        document.documentElement.classList.remove("galaxy-theme");

        document.documentElement.classList.toggle("inferno-theme");

        if (document.documentElement.classList.contains("inferno-theme")) {
            localStorage.setItem("secretTheme", "inferno");
        } else {
            localStorage.removeItem("secretTheme");
        }

        secretCode = "";
    }

});

// MOBILE HAMBURGER MENU

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("open");

        if (navLinks.classList.contains("open")) {
            menuToggle.textContent = "✕";
            menuToggle.setAttribute("aria-label", "Close menu");
        } else {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Open menu");
        }

    });

}

// SECRET THEME HELP

const secretHelpBtn = document.querySelector("#secret-help-btn");
const secretHelp = document.querySelector("#secret-help");

if (secretHelpBtn && secretHelp) {

    secretHelpBtn.addEventListener("click", function () {

        const isOpen = secretHelp.style.display === "block";

        if (isOpen) {
            secretHelp.style.display = "none";
            secretHelpBtn.textContent = "↓";
            secretHelpBtn.setAttribute("aria-expanded", "false");
        } else {
            secretHelp.style.display = "block";
            secretHelpBtn.textContent = "↑";
            secretHelpBtn.setAttribute("aria-expanded", "true");
        }

    });

}