const form = document.querySelector("form")
const inputKm = document.querySelector("#km")
const inputMiles = document.querySelector("#miles")

const kmForMile = 0.621371
const mileForKm = 1.60934

const manageInputs = () => {
    if (inputKm.value.trim() !== '') {
        inputMiles.disabled = true
    } else if (inputMiles.value.trim() !== '') {
        inputKm.disabled = true
    } else {
        inputKm.disabled = false
        inputMiles.disabled = false
    }
}

inputKm.addEventListener('input', manageInputs)
inputMiles.addEventListener('input', manageInputs)

form.onsubmit = (event) => {
    event.preventDefault()

    const valorKm = parseFloat(inputKm.value.replace(',', '.'))
    const valorMiles = parseFloat(inputMiles.value.replace(',', '.'))

    if(!inputKm.disabled && !isNaN(valorKm)) {
        const resultado = (valorKm * kmForMile).toFixed(2)
        inputMiles.value = resultado
    } else if (!inputMiles.disabled && !isNaN(valorMiles)) {
        const resultado = (valorMiles * mileForKm).toFixed(2)
        inputKm.value = resultado
    } else {
        alert('Por favor, insira um número válido para converter')
    }
}

const resetBtn = document.querySelector('#reset')

resetBtn.addEventListener("click", () => {
    inputKm.disabled = false
    inputMiles.disabled = false
})