function getInputValueById(id) {
    const value = document.getElementById(id).value ;
    const convertedValue = parseInt(value);
    return convertedValue ;
} 
// innerText er jonno --------

function getInnerTextById(id) {
    const value = document.getElementById(id).innerText;
    const convertedValue = parseInt(value);
    return convertedValue ;
}