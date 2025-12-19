
const getViewportWidth = () => window.innerWidth || document.documentElement.clientWidth;


const vw = getViewportWidth();
console.log(`Die Viewport-Breite beträgt: ${vw} Pixel.`);

const screenWidth = window.screen.width;
if (vw < 0.3 * screenWidth) {
  alert('Warnung: Viewport-Breite ist weniger als 30% der Bildschirmbreite.');
}

