const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")){
    themeToggle.innerHTML = "☀️";
  } else{
    themeToggle.innerHTML = "🌙";
  }
});