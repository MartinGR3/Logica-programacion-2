function convertir() {
            let input = document.querySelector("#celsiusInput").value;
            let resultado = document.querySelector("#resultado");

            resultado.textContent = "";

            // Validar si es número o esta vacio
            if (input === "" || input=="e" || input=="E") {
                resultado.innerHTML = `
                Fahrenheit: -- °F <br>
                Kelvin: -- °K
            `;
                document.getElementById("celsiusInput").value = "";
                return;
            }

            let celsius = parseFloat(input);

            // Conversiones
            let fahrenheit = (celsius * 9/5) + 32;
            let kelvin = celsius + 273.15;

            // Mostrar resultados
            resultado.innerHTML = `
                Fahrenheit: ${fahrenheit.toFixed(2)} °F <br>
                Kelvin: ${kelvin.toFixed(2)} °K
            `;
        }