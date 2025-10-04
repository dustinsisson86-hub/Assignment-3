function convertTemperature(temp, scale) {
  if (scale === "C") {
    return (temp * 9/5) + 32;
  } else if (scale === "F") {
    return (temp - 32) * 5/9;
  }
}

function convert() {
  let temp = +document.getElementById("tempInput").value;
  let scale = document.getElementById("scaleInput").value;
  let result = convertTemperature(temp, scale);
  let output = document.getElementById("result");

  if (scale === "C") {
    output.textContent = `${temp}°C is ${result.toFixed(2)}°F`;
  } else {
    output.textContent = `${temp}°F is ${result.toFixed(2)}°C`;
  }
}