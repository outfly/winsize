function numConvert(input) {
  return new Intl.NumberFormat("ar-BH").format(input);
}

function updateMetrics() {
  document.getElementById("scr-wth").innerHTML = numConvert(screen.width);
  document.getElementById("scr-hgt").innerHTML = numConvert(screen.height);
  document.getElementById("scr-pxl-r").innerHTML = numConvert(devicePixelRatio);
  document.getElementById("win-wth").innerHTML = numConvert(innerWidth);
  document.getElementById("win-hgt").innerHTML = numConvert(innerHeight);
}

// Update on page launch
updateMetrics();

// Update on resize
window.addEventListener("resize", updateMetrics);
