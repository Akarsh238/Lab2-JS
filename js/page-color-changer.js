// page-color-changer.js

document.addEventListener('DOMContentLoaded', () => {
  // STEP 1: DECLARE CONSTANTS
  const redSlider = document.getElementById('red');
  const greenSlider = document.getElementById('green');
  const blueSlider = document.getElementById('blue');
  const page = document.documentElement;

  // Guard: if any slider is missing, bail gracefully
  if (!redSlider || !greenSlider || !blueSlider) {
    console.warn('RGB sliders not found. Expected #red, #green, #blue.');
    return;
  }

  // STEP 2: EVENT LISTENERS
  const onChange = () => updateBackgroundColor();
  redSlider.addEventListener('input', onChange);
  greenSlider.addEventListener('input', onChange);
  blueSlider.addEventListener('input', onChange);
  redSlider.addEventListener('change', onChange);
  greenSlider.addEventListener('change', onChange);
  blueSlider.addEventListener('change', onChange);

  // STEP 3: UPDATE FUNCTION
  function updateBackgroundColor() {
    const r = Number(redSlider.value) || 0;
    const g = Number(greenSlider.value) || 0;
    const b = Number(blueSlider.value) || 0;

    const rgbColor = `rgb(${r}, ${g}, ${b})`;
    page.style.backgroundColor = rgbColor;

    console.log(`Background color changed to: ${rgbColor}`);
  }

  // STEP 4: INITIALIZE
  updateBackgroundColor();
});
