document
  .getElementById("cash-out-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const accountNumber = document.getElementById(
      "cashout-account-number"
    ).value;

    const amount = getInputValueById("add-cashout-amount");
    const pinNumber = getInputValueById("cash-out-pin");
    const mainBalance = getInnerTextById("main-balance");

    if (accountNumber.length === 11) {
      if (pinNumber === 1234) {
        const sum = mainBalance - amount;
        setInnerTextById("main-balance", sum);
      } else {
        alert("invalid pin");
      }
    } else {
      alert("invalid number");
    }
  });
