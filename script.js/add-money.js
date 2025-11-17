// document.getElementById("add-money-btn").addEventListener("click", function (event) {
//     event.preventDefault();
//     const mainBalance = document.getElementById("main-balance").innerText ;
//     const convertedMainBalance = parseFloat(mainBalance);
//     const accountNumber = document.getElementById("account-number").value ;
//     const addAmount = document.getElementById("add-amount").value;
//     const convertedAddAmount = parseFloat(addAmount);
//     const pinNumber = document.getElementById("pin").value ;
//     const convertedPin = parseInt(pinNumber);
//     console.log(typeof pinNumber);
    
//     if (accountNumber.length === 11) {
//         if (convertedPin === 1234) {
//             const sum = convertedMainBalance + convertedAddAmount ;
//             document.getElementById("main-balance").innerText = sum ; 
//         }
//         else{
//             alert ("invalid pin")
//         }
//     }
//     else{
//         alert ("invalid account number");
//     }
// })






// =---------




document.getElementById("add-money-btn").addEventListener("click", function (event) {
    event.preventDefault();
    const amount = getInputValueById('add-amount');
    const pin = getInputValueById('pin');
    
    const accoutnNumber = document.getElementById("account-number").value ;
    const mainBalance = getInnerTextById("main-balance");

    if (accoutnNumber.length === 11) {
        if (pin === 1234) {
            const sum = mainBalance + amount ;
            // document.getElementById("main-balance").innerText = sum ;
            setInnerTextById("main-balance", sum);
        }
        else{
            alert("Invalid pin");
        }
    }
    else{
        alert("Invalid Account Number");
    }
}) 