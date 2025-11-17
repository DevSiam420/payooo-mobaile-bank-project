document
  .getElementById("transaction-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("add-money", "none");
    handleToggle("cashout", "none");
    handleToggle("transaction" , "block");
  });
