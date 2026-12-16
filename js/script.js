"use strict";

// Reveal About page information
const factBtn = document.querySelector("#fact-btn");
const funFact = document.querySelector("#fun-fact");

if (document.body.classList.contains("war-tanks-page") && !document.querySelector("h1")) {
  const heading = document.createElement("h1");
  heading.className = "visually-hidden";
  heading.textContent = document.title;

  const header = document.querySelector("header");
  const nav = header?.querySelector("nav");
  if (header) {
    header.insertBefore(heading, nav?.nextSibling ?? header.firstChild);
  }
}

if (factBtn && funFact) {
  factBtn.setAttribute("aria-controls", funFact.id);
  factBtn.setAttribute("aria-expanded", String(!funFact.hidden));
  factBtn.addEventListener("click", () => {
    funFact.hidden = !funFact.hidden;
    factBtn.setAttribute("aria-expanded", String(!funFact.hidden));
  });
}

const movieBtn = document.querySelector("#movie-btn");
const favShow = document.querySelector("#fav-show");

if (movieBtn && favShow) {
  movieBtn.setAttribute("aria-controls", favShow.id);
  movieBtn.setAttribute("aria-expanded", String(!favShow.hidden));
  movieBtn.addEventListener("click", () => {
    favShow.hidden = !favShow.hidden;
    movieBtn.setAttribute("aria-expanded", String(!favShow.hidden));
  });
}

const skillPills = document.querySelectorAll(".skill-pill");

skillPills.forEach((pill, index) => {
  const detail = pill.querySelector(".skill-detail");
  if (!detail) {
    return;
  }

  const skillName = Array.from(pill.childNodes)
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent)
    .join("")
    .trim();

  if (!detail.id) {
    detail.id = `skill-detail-${index + 1}`;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "skill-pill-toggle";
  button.textContent = skillName;
  button.setAttribute("aria-controls", detail.id);
  button.setAttribute("aria-expanded", String(!detail.hidden));
  pill.replaceChildren(button, detail);

  const toggleDetail = () => {
    detail.hidden = !detail.hidden;
    button.setAttribute("aria-expanded", String(!detail.hidden));
  };

  button.addEventListener("click", toggleDetail);
});


const toggle = document.getElementById("dark-mode-toggle");

if (toggle) {
  const savedTheme = localStorage.getItem("theme");
  const isDark = savedTheme === "dark";

  document.documentElement.classList.toggle("dark", isDark);
  toggle.checked = isDark;
  toggle.setAttribute("aria-label", "Dark mode");

  toggle.addEventListener("change", () => {
    const useDarkTheme = toggle.checked;
    document.documentElement.classList.toggle("dark", useDarkTheme);
    localStorage.setItem("theme", useDarkTheme ? "dark" : "light");
  });
}

// DARK MODE CURSOR LIGHT RAY

const canAnimateRibbon =
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const ribbonCanvas = document.createElement("canvas");
ribbonCanvas.id = "cursor-ribbon";
ribbonCanvas.setAttribute("aria-hidden", "true");
document.body.appendChild(ribbonCanvas);

const ribbonCtx = ribbonCanvas.getContext("2d");

let ribbonPoints = [];
let isMoving = false;
let stopTimer;
let ribbonFrame = null;

function resizeRibbon() {
    if (!canAnimateRibbon || !ribbonCtx) {
      return;
    }

    ribbonCanvas.width = window.innerWidth;
    ribbonCanvas.height = window.innerHeight;
}

resizeRibbon();
if (canAnimateRibbon) {
    window.addEventListener("resize", resizeRibbon);
}

document.addEventListener("mousemove", (event) => {
    if (
      !canAnimateRibbon ||
      !ribbonCtx ||
      !document.documentElement.classList.contains("dark")
    ) {
      return;
    }

  isMoving = true;
  clearTimeout(stopTimer);

  stopTimer = setTimeout(() => {
    isMoving = false;
  }, 80);

  ribbonPoints.push({
    x: event.clientX + 18,
    y: event.clientY + 18,
    life: 1
  });

  if (ribbonPoints.length > 20) {
      ribbonPoints.shift();
  }

  if (ribbonFrame === null) {
    ribbonFrame = requestAnimationFrame(drawRibbon);
  }
});

function drawRibbon() {
    ribbonFrame = null;

    if (
        !canAnimateRibbon ||
        !ribbonCtx ||
        !document.documentElement.classList.contains("dark")
    ) {
        ribbonPoints = [];
        return;
    }

    ribbonCtx.clearRect(
        0,
        0,
        ribbonCanvas.width,
        ribbonCanvas.height
    );

    if (ribbonPoints.length > 1) {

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

    if (ribbonPoints.length > 0) {
      ribbonFrame = requestAnimationFrame(drawRibbon);
    }
}

if (canAnimateRibbon && ribbonCtx) {
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
    if (event.matches && ribbonFrame !== null) {
      cancelAnimationFrame(ribbonFrame);
      ribbonFrame = null;
      ribbonPoints = [];
      ribbonCtx.clearRect(0, 0, ribbonCanvas.width, ribbonCanvas.height);
    }
  });
}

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
    menuToggle.setAttribute("aria-controls", "nav-links");
    menuToggle.setAttribute("aria-expanded", "false");

    const setMenuOpen = (isOpen) => {
      navLinks.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      menuToggle.textContent = isOpen ? "✕" : "☰";
    };

    menuToggle.addEventListener("click", () => {
      setMenuOpen(!navLinks.classList.contains("open"));
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

}

// SECRET THEME HELP

const secretHelpBtn = document.querySelector("#secret-help-btn");
const secretHelp = document.querySelector("#secret-help");

if (secretHelpBtn && secretHelp) {
  secretHelpBtn.setAttribute("aria-controls", "secret-help");
  secretHelpBtn.setAttribute(
    "aria-label",
    secretHelp.hidden ? "Show theme hints" : "Hide theme hints"
  );
  secretHelpBtn.addEventListener("click", () => {
    const isOpen = !secretHelp.hidden;

    secretHelp.hidden = isOpen;
    secretHelpBtn.textContent = isOpen ? "↓" : "↑";
    secretHelpBtn.setAttribute("aria-expanded", String(!isOpen));
    secretHelpBtn.setAttribute(
      "aria-label",
      isOpen ? "Show theme hints" : "Hide theme hints"
    );
  });
}

const gameNewTabBtn = document.querySelector("#game-new-tab-btn");
const gameFrame = document.querySelector("#game-frame");

if (gameNewTabBtn && gameFrame) {
    gameNewTabBtn.addEventListener("click", function () {
        const gameUrl = new URL(gameFrame.src, window.location.href);
        gameUrl.searchParams.set("fitToViewport", "true");
        window.open(gameUrl.href, "_blank", "noopener,noreferrer");
    });
}

const pageImages = document.querySelectorAll("img");
pageImages.forEach((image, index) => {
  image.decoding = "async";
  if (index > 0 && !image.classList.contains("war-tanks-logo")) {
    image.loading = "lazy";
  }
});
