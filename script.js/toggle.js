document.getElementById("cashout").style.display = "none" ;

document.getElementById("add-money-box").addEventListener("click", function () {
    handleToggle('cashout', 'none');
    handleToggle('add-money', 'block');
    handleToggle("transaction" , "none");
});
document.getElementById("cash-out-box").addEventListener("click",function () {
        handleToggle('cashout', 'block');
    handleToggle('add-money', 'none');
    handleToggle("transaction" , "none");
   
})


