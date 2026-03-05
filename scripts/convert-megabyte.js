const form = document.querySelector("form")
const inputMbytes = document.querySelector("#bytes")
const inputMbit = document.querySelector("#bits")

const numberForCalc = 8

const manageInputs = () => {
    if (inputMbytes.value.trim() !== '') {
        inputMbit.disabled = true
    } else if (inputMbit.value.trim() !== '') {
        inputMbytes.disabled = true
    } else {
        inputMbytes.disabled = false
        inputMbit.disabled = false
    }
}

inputMbytes.addEventListener('input', manageInputs)
inputMbit.addEventListener('input', manageInputs)

form.onsubmit = (event) => {
    event.preventDefault()

    const valorMbytes = parseFloat(inputMbytes.value.replace(',', '.'))
    const valorMbit = parseFloat(inputMbytes.value.replace(',', '.'))

    if (!inputMbytes.disabled && !isNaN(valorMbytes)) {
        const resultado = (valorMbytes * numberForCalc).toFixed(2)
        inputMbit.value = resultado
    } else if (!inputMbit.disabled && !isNaN(valorMbit)) {
        const resultado = (valorMbit / numberForCalc).toFixed(2)
        inputMbytes.value = resultado
    } else {
        alert("Por favor, insira um número válido")
    }
}

const resetBtn = document.querySelector('#reset')

resetBtn.addEventListener("click", () => {
    inputMbytes.disabled = false
    inputMbit.disabled = false
})