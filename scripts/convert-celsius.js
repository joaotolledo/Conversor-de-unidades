const form = document.querySelector("form")
const inputCelsius = document.querySelector("#celsius")
const inputKelvin = document.querySelector("#kelvin")

const numberForCalculation = 273.15

const manageInputs = () => {
    if (inputCelsius.value.trim() !== '') {
        inputKelvin.disabled = true
    } else if (inputKelvin.value.trim() !== '') {
        inputCelsius.disabled = true
    } else {
        inputCelsius.disabled = false
        inputKelvin.disabled = false
    }
}

inputCelsius.addEventListener('input', manageInputs)
inputKelvin.addEventListener('input', manageInputs)

form.onsubmit = (event) => {
    event.preventDefault()

    const valorCelsius = parseFloat(inputCelsius.value.replace(',', '.'))
    const valorKelvin = parseFloat(inputKelvin.value.replace(',', '.'))

    if (!inputCelsius.disabled && !isNaN(valorCelsius)) {
        const resultado = (valorCelsius + numberForCalculation).toFixed(2)
        inputKelvin.value = resultado + " K"
    } else if (!inputKelvin.disabled && !isNaN(valorKelvin)) {
        const resultado = (valorKelvin - numberForCalculation).toFixed(2)
        inputCelsius.value = resultado + " °C"
    } else {
        alert("Por favor, insira um número válido!")
    }
}

const resetBtn = document.querySelector('#reset')

resetBtn.addEventListener("click", () => {
    inputCelsius.disabled = false
    inputKelvin.disabled = false
})