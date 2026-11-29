const message = document.querySelector(".rotation-message");
const orientation = window.matchMedia("(orientation: portrait)");

function verifierOrientation() {
    if (orientation.matches) {
        message.classList.add("visible");
    } else {
        message.classList.remove("visible");
    }
}

// Vérification au chargement
verifierOrientation();

// Vérification à chaque changement d'orientation
orientation.addEventListener("change", verifierOrientation);

// Vérification supplémentaire lors du redimensionnement
window.addEventListener("resize", verifierOrientation);

const bouton = document.getElementById("plein-ecran");

bouton.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (erreur) {
        console.log("Le plein écran n'est pas disponible.");
    }
});

document.addEventListener("fullscreenchange", () => {
    bouton.textContent = document.fullscreenElement
        ? "✕ QUITTER"
        : "⛶ PLEIN ÉCRAN";
});
