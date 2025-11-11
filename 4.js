function findFirstHalfSum(arr) {
    if (!arr || arr.length === 0) {
        return 0;
    }
    
    const halfLength = Math.ceil(arr.length / 2);
    const firstHalf = arr.slice(0, halfLength);
    const sum = firstHalf.reduce((acc, num) => acc + num, 0);
    
    console.log(`Массив: [${arr}]`);
    console.log(`Первая половина: [${firstHalf}]`);
    console.log(`Сумма первой половины: ${sum}`);

    
    return sum;
}

findFirstHalfSum([1, 2, 3, 4, 5, 6]);
findFirstHalfSum([10, 20, 30, 40]);
findFirstHalfSum([5]);
findFirstHalfSum([2, 4, 6, 8, 10]);