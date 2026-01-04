const btn = document.querySelector('#btn')
const amountInput = document.querySelector('#amount')
const fromCurrency = document.querySelector('#fromCurrency1')
const toCurrency = document.querySelector('#toCurrency2')
const result = document.querySelector('#result')



const API_URL = "https://v6.exchangerate-api.com/v6/{api_key}/latest/USD"


fetch(API_URL)
    .then(response => response.json())
    .then(value => {
        const currencies = Object.keys(value.conversion_rates)
        // Object.keys() is a static method that returns an array of a given object's own enumerable string-keyed property names
        // https://webdesign.tutsplus.com/currency-converter-with-html-css-and-vanilla-javascript--cms-108362t

        currencies.forEach(currency => {
            const opt1 = document.createElement("option")
            const opt2 = document.createElement("option")

            opt1.value = opt2.value = currency
            opt1.textContent = opt2.textContent = currency

            fromCurrency.appendChild(opt1)
            toCurrency.appendChild(opt2)
        })

    })


btn.addEventListener('click', () => {
    const amount = amountInput.value

    if (amount === "" || amount <= 0) {
        result.textContent = "Enter a valid amount"
        return
    }

    fetch(API_URL)
        .then(response => response.json())
        .then(value => {
            const rates = value.conversion_rates
            const from = fromCurrency.value
            const to = toCurrency.value
            console.log(to, from)

            fetch(`https://v6.exchangerate-api.com/v6/{api_key}/pair/${from}/${to}/${amount}`)
                .then(response => response.json())
                .then(value => {
                    // amount = value;
                    console.log(value)
                    // console.log(amount)
                    const converted = value.conversion_result
                    result.innerHTML = `${amount} ${from} = <b>${converted} ${to}</b>`
                })

        })
})
