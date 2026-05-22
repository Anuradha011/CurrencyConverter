const currencyFirstEl = document.getElementById("currency-first");

const worthFirstEl = document.getElementById("worth-first");

const currencySecondEl = document.getElementById("currency-second");

const worthSecondEl = document.getElementById("worth-second");

const exchangeRateEl = document.getElementById("exchange-rate");

const API_KEY = "573d453793bb986646a250b8";

// fetch(
//   `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${currencyFirstEl.value}`
// )


// updateRate()

function updateRate() {
  fetch(
   `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${currencyFirstEl.value}`
)
    .then(res => res.json())
    .then(data => {
      const rate = data.conversion_rates[currencySecondEl.value];

      exchangeRateEl.innerText = 
        `1 ${currencyFirstEl.value} = ${rate} ${currencySecondEl.value}`;

      worthSecondEl.value = (worthFirstEl.value * rate).toFixed(2);
    })
    .catch(err => console.error("Fetch error:", err));
}

currencyFirstEl.addEventListener("change", updateRate);

currencySecondEl.addEventListener("change",updateRate);

worthFirstEl.addEventListener("input",updateRate);
