function convertTemp() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (temp === "") {
    result.innerHTML = "⚠️ Please enter a temperature!";
    result.style.color = "red";
    return;
  }

  temp = parseFloat(temp);
  let output = "";

  if (unit === "C") {
    output = `${temp} °C = ${(temp * 9/5 + 32).toFixed(2)} °F | ${(temp + 273.15).toFixed(2)} K`;
  } 
  else if (unit === "F") {
    output = `${temp} °F = ${((temp - 32) * 5/9).toFixed(2)} °C | ${(((temp - 32) * 5/9) + 273.15).toFixed(2)} K`;
  } 
  else if (unit === "K") {
    output = `${temp} K = ${(temp - 273.15).toFixed(2)} °C | ${(((temp - 273.15) * 9/5) + 32).toFixed(2)} °F`;
  }

  result.innerHTML = output;
  result.style.color = "#00e676";
}
