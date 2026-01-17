// Задача: Напишите функцию, которая возвращает true,
// Trueесли ТОЛЬКО ОДИН из логических флагов равен true True,
// в противном случае возвращает false False. Если логических флагов нет, верните false.False
// Вход	Ожидаемый результат
//     []	False
//     [True, False, False]	True
//     [True, False, False, True]	False
//     [False, False, False, False]	False


function onlyOne(...arguments) {
    return arguments.flat(1).filter(item => item  === true).length === 1
}


console.log('1:', onlyOne([])) //False
console.log('1:', onlyOne([true, false, false])) // True
console.log('1:', onlyOne([true, false, false, true])) // False
console.log('1:', onlyOne([false, false, false, false])) // False