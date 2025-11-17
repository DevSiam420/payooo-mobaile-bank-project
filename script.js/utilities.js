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
// innertext set korar jonno --

function setInnerTextById (id , value) {
document.getElementById(id).innerText = value ;
}

// section block korar jonno
function handleToggle (id , status) {
    document.getElementById(id).style.display = status;
}


