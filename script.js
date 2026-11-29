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
