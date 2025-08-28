function calculateFees() {
    let hours =document.getElementById('hours').value
    let ratePerHour = 20
    let fees;

    if (isNaN(hours) || hours < 1) {
      let result=document.getElementById('result').textContent = "Please enter a valid number of hours."
        return;
    }

    if (hours == 0) {
        fees = 0;
    }

    else {
        fees = hours*ratePerHour

    }

   let result= document.getElementById('result')
   result.textContent = `THE PARKING FEES=RS ${fees.toFixed(0)}`
}