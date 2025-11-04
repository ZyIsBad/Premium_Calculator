const buttons = document.querySelectorAll("button");
const input = document.querySelector("input");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "C") {
      input.value = "";
    } else if (btn.textContent === "=") {
      input.value = eval(input.value);
    } else {
      input.value += btn.textContent;
    }
  });
});
