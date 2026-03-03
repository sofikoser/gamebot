'use strict'
let userNumber = '';
let answerNum;
let textFromPromt = '';
let tries = 3;
let mysteryNumber = randomGenerate(1, 100);


const checkIsNumber = function (userNumber) {
    if (userNumber === null) {
        alert ("Вы завершили игру");
        return;
    }
    let answerNum = userNumber.trim(); 
    if (answerNum === "" || isNaN(parseFloat(answerNum)) || !isFinite(answerNum)) {
        return false;
    } else {
        return answerNum;
    }  
}


function randomGenerate(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


const gameBotFunction = function() {
    userNumber = prompt('Угадайте число от 0 до 100')
    
    let answerNum = checkIsNumber(userNumber);
    if (answerNum === false) {
        userNumber = prompt('Ошибка! Введите число цифрами.');
        return gameBotFunction();
    }


    if (answerNum > mysteryNumber) {
        alert('Загаданное число меньше. Осталось попыток: ' + (tries-1));
    }
    else if (answerNum < mysteryNumber) {
        alert ('Загаданное число больше. Осталось попыток: ' + (tries-1));    
    }
    else {
        let playAgain = confirm('Поздравляем с победой! Хотите попробовать еще?');
        if (playAgain) {
            mysteryNumber = randomGenerate(1, 100);
            tries = 3;
            return gameBotFunction();
        } else {
            tries = 0;
        }
    }


    tries--;
    if (tries > 0) {
        return gameBotFunction();
    } 
    else {
        let again = confirm('Попытки истекли. Хотите сыграть еще?');
        if (again) {
            tries = 3;
            mysteryNumber = randomGenerate(1, 100);
            return gameBotFunction();
        }
        else {
            alert('Вы завершили игру');
            return; 
        }
    }
}


console.log(mysteryNumber);
gameBotFunction()
