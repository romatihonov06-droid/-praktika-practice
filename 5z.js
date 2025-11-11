function bubbleSort(arr) {
    const sortedArray = [...arr];
    const n = sortedArray.length;
    for (let i = 0; i < n - 1; i++) {
        
        for (let j = 0; j < n - 1 - i; j++) {
            
            if (sortedArray[j] > sortedArray[j + 1]) {
              
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
            }
        }
    }
    
    return sortedArray;
}


const testArrays = [
    [64, 34, 25, 12, 22, 11, 90],
    [5, 1, 4, 2, 8],
    [3, 0, 2, 5, -1, 4, 1],
    [1],
    [],
    [9, 8, 7, 6, 5, 4, 3, 2, 1],
    [1, 2, 3, 4, 5],
    [10, -3, 7, -8, 0, 15]
];


console.log(" ПУЗЫРЬКОВАЯ сортировка\n");

testArrays.forEach((arr, index) => {
    console.log(`Тест ${index + 1}:`);
    console.log(`Исходный массив: [${arr}]`);
    const sorted = bubbleSort(arr);
    console.log(`Отсортированный: [${sorted}]`);
    console.log("---");
});

