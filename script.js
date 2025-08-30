let output = document.getElementById('screen');
        let number1 = 1;
        let number2 = 2;
        let number3 = 3;
        let number4 = 4;
        let number5 = 5;
        let number6 = 6;
        let number7 = 7;
        let number8 = 8;
        let number9 = 9;
        let number0 = 0;
        document.getElementById("it1").addEventListener('click', function () {
            output.textContent += number1;
        });
        document.getElementById("it2").addEventListener('click', function () {
            output.textContent += number2;
        });
        document.getElementById("it3").addEventListener('click', function () {
            output.textContent += number3;
        });
        document.getElementById("it4").addEventListener('click', function () {
            output.textContent += number4;
        });
        document.getElementById("it5").addEventListener('click', function () {
            output.textContent += number5;
        });
        document.getElementById("it6").addEventListener('click', function () {
            output.textContent += number6;
        });
        document.getElementById("it7").addEventListener('click', function () {
            output.textContent += number7;
        });
        document.getElementById("it8").addEventListener('click', function () {
            output.textContent += number8;
        });
        document.getElementById("it9").addEventListener('click', function () {
            output.textContent += number9;
        });
        document.getElementById("it0").addEventListener('click', function () {
            output.textContent += number0;
        });
        document.getElementById("del").addEventListener('click', function () {
            output.textContent = output.textContent.slice(0, -1);
        });
        document.getElementById("clear").addEventListener('click', function () {
            output.textContent = null;
        });
        document.getElementById("itdot").addEventListener('click', function () {
            output.textContent += ".";
        });

        function addition() {
            if (output.textContent) {
                output.textContent += "+";
            }
        }
        function subtraction() {
            if (output.textContent) {
                output.textContent += "-";
            }
        }
        function multiplication() {
            if (output.textContent) {
                output.textContent += "*";
            }
        }
        function division() {
            if (output.textContent) {
                output.textContent += "/";
            }
        }
        function equals() {
            if (output.textContent) {
                output.textContent = eval(output.textContent);
            }
        }