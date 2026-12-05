let expression = "";

let display = document.querySelector(".expression");
let result = document.querySelector(".result");

let buttons = document.querySelectorAll("button");

function updateDisplay() {
    display.innerText = expression || " ";
}
// 
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.innerText;

        if (!isNaN(value) || value === ".") {

            expression += value;

        }

        else if (["+", "−", "×", "÷"].includes(value)) {

            let operator = {
                "×": "*",
                "÷": "/",
                "−": "-"
            };

            expression += operator[value] || value;

        }

        else if (value === "AC") {

            expression = "";
            result.innerText = "0";

        }

        else if (value === "DEL") {

            expression = expression.slice(0, -1);

        }

        else if (value === "%") {

            expression += "/100";

        }

        else if (value === "=") {

            try {

                if (expression.trim() === "") return;

                if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
                    throw new Error("Invalid expression");
                }

                let answer = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(answer)) {
                    throw new Error("Invalid result");
                }

                result.innerText = answer;
                expression = String(answer);

            }

            catch {

                result.innerText = "Error";

            }

        }

        updateDisplay();

    });

});