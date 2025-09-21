const input = document.getElementById("inputText");
const button = document.getElementById("buttonText");

button.addEventListener("click", () => {
  const value = input.value;
  if (value) {
    // solo guardar si hay algo escrito
    localStorage.setItem("myData", value);
    input.value = "";
  }
});
