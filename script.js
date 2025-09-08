function numberCheck(){
    let number = prompt(`Enter a number to check if its odd or even`);

    if (number >= 90) {
        alert(`The grade is A`)
    } else if (number > 79){
        alert(`The grade is B`)
    } else if (number > 69){
        alert(`The grade is C`)
    } else if (number <= 69){
        alert(`The grade is D`)
    }
}
document.getElementById('btnCheck').addEventListener('click', numberCheck);