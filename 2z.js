
console.log("VAR ");
var userName = "Алиса";
console.log("Первое объявление:", userName); 

var userName = "Боб"; 
console.log("Второе объявление:", userName); 


console.log("\n LET ");
let userAge = 25;
console.log("Первое объявление:", userAge); 

userAge = 30; 
console.log("Изменение значения:", userAge); 


console.log("\n CONST ");
const USER_EMAIL = "user@example.com";
console.log("Первое объявление:", USER_EMAIL); 


console.log("\n=== РАЗНЫЕ ОБЛАСТИ ВИДИМОСТИ ===");


{
    let counter = 100;
    console.log("Внутри блока 1:", counter); 
}

{
    let counter = 200; 
    console.log("Внутри блока 2:", counter); 
}


var globalVar = "глобальная";
console.log("Глобальная var:", globalVar);

function testFunction() {
    var globalVar = "локальная"; 
    console.log("Локальная var в функции:", globalVar); 
}
testFunction();

console.log("Глобальная var после функции:", globalVar); 

console.log("\n ВЫВОД ");
console.log("var - разрешает повторное объявление в той же области видимости");
console.log("let - запрещает повторное объявление, но разрешает изменение значения");
console.log("const - запрещает и повторное объявление, и изменение значения");