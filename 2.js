'use strict';

function isValueInArray(arr, value) {
    return arr.includes(value);
}


function printLastChar(str) {
    if (str && str.length > 0) {
        console.log(`Последний символ строки "${str}": ${str[str.length - 1]}`);
    } else {
        console.log('Строка пустая');
    }
}

console.log(isValueInArray([1, 2, 3], 2)); 
printLastChar("JavaScript"); 