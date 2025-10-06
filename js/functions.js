document.addEventListener("DOMContentLoaded", function() {
  const calculateBtn = document.getElementById("calculateBtn");

  calculateBtn.addEventListener("click", function() {
    const amount = parseFloat(document.getElementById("amount").value);
    const vatRate = 0.255;

    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    const vat = (amount * vatRate).toFixed(2);
    const total = (amount + parseFloat(vat)).toFixed(2);

    document.getElementById("vat").textContent = vat;
    document.getElementById("total").textContent = total;
  });
});
