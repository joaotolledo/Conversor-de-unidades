const form = document.querySelector("form")

form.onsubmit = (event) => {
    event.preventDefault()

    let result = document.querySelector(".results")

    if(result) {
        result.style.display = "flex"
    }

    mostrarResultado()
}

function calcIMC() {
    let peso = document.querySelector("#peso")
    let altura = document.querySelector("#altura")

    let pesoNumber = peso.value.replaceAll(',', '.')
    pesoNumber = parseFloat(pesoNumber)

    let alturaNumber = altura.value.replaceAll(',', '.')
    alturaNumber = parseFloat(alturaNumber)

    let calculoIMC = pesoNumber / (alturaNumber * alturaNumber)

    return calculoIMC
}

function mostrarResultado() {
    let numberResult = document.querySelector("#numberResult")
    let descriptionResult = document.querySelector("#descriptionResult")

    const resultadoCalculado = calcIMC()

    numberResult.textContent = "Resultado: " + resultadoCalculado.toFixed(2)

    const descIMC = (valorIMC) => {
        let r = ''

        if (valorIMC < 18.5) {
            r = "Descrição: Abaixo do peso"
        } else if (valorIMC >= 18.5 && valorIMC <= 24.9) {
            r = "Descrição: Peso normal"
        } else if (valorIMC >= 25 && valorIMC <= 29.9) {
            r = "Descrição: Sobrepeso"
        } else if (valorIMC >= 30 && valorIMC <= 34.9) {
            r = "Descrição: Obesidade Grau I"
        } else if (valorIMC >= 35 && valorIMC <= 39.9) {
            r = "Descrição: Obesidade Grau II"
        } else {
            r = "Descrição: Obesidade Grau III"
        }

        return r
    }

    descriptionResult.textContent = descIMC(resultadoCalculado)
}