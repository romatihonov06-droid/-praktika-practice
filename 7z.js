function accessObjectProperty(obj, propertyName) {
    try {
        const value = obj[propertyName];
        console.log(`Значение свойства "${propertyName}": ${value}`);
        return value;
    } catch (error) {
        if (error instanceof TypeError) {
            console.error(`Ошибка TypeError: ${error.message}`);
            console.error('Не удалось получить доступ к свойству неопределенного объекта');
        } else {
            console.error(`Произошла другая ошибка: ${error.message}`);
        }
        return null;
    }
}

console.log("Пример 1");
const person = { name: "Иван", age: 30 };
accessObjectProperty(person, "name");

console.log("\n Пример 2");
let undefinedObject;
accessObjectProperty(undefinedObject, "someProperty");

console.log("\ Пример 3");
accessObjectProperty(null, "property");

console.log("\nПример 4");
const car = { brand: "Toyota" };
accessObjectProperty(car, "color");