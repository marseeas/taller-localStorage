const dataSpan = document.getElementById("data");
const storedData = localStorage.getItem("myData");

dataSpan.textContent = storedData ? storedData : "No hay dato guardado aún";
