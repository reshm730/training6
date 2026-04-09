var contain = document.querySelector("#contain");
var icon = document.querySelector("#icon");
var btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
  if (contain.classList.contains("dark")) {
    contain.classList.remove("dark");
    contain.classList.add("light");
    btn.innerHTML = "off";
    icon.classList.remove("ri-lightbulb-line");
    icon.classList.add("ri-lightbulb-flash-fill");
  } else {
    contain.classList.remove("light");
    contain.classList.add("dark");
    btn.innerHTML = "on";
    icon.classList.remove("ri-lightbulb-flash-fill");
    icon.classList.add("ri-lightbulb-line");
  }
});