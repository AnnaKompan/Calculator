const calculatorBtnOperator = document.querySelector(
  ".calculator-btn__operator"
);
document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector(".calculator-input");
  const btn = document.querySelectorAll(
    ".calculator-btn__operator, .calculator-btn, .calculator-btn__equal"
  );

  btn.forEach((b) => {
    b.addEventListener("click", () => {
      const value = b.value;

      if (value === "AC") {
        input.value = "";
      } else if (value === "DE") {
        input.value = input.value.toString().slice(0, -1);
      } else if (value === "=") {
        try {
          input.value = eval(input.value);
        } catch {
          input.value = "Error";
        }
      } else {
        input.value += value;
      }
    });
  });
});
