function loadUrls(urls) {
    const promises = urls.map(url => {
        return fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(data => {
                return {
                    url: url,
                    data: data,
                    status: 'success'
                };
            })
            .catch(error => {
                return {
                    url: url,
                    error: error.message,
                    status: 'error'
                };
            });
    });
    return Promise.all(promises);
}

const urls = [
    'https://jsonplaceholder.typicode.com/posts/1',
    'https://jsonplaceholder.typicode.com/posts/2',
    'https://invalid-url-that-will-fail.com',
    'https://jsonplaceholder.typicode.com/posts/3'
];

console.log('Начинаем загрузку URL...');

loadUrls(urls)
    .then(results => {
        console.log('Все загрузки завершены:');
        results.forEach((result, index) => {
            console.log(`\nURL ${index + 1}: ${result.url}`);
            console.log(`Статус: ${result.status}`);
            
            if (result.status === 'success') {
                console.log(`Данные (первые 100 символов): ${result.data.substring(0, 100)}...`);
            } else {
                console.log(`Ошибка: ${result.error}`);
            }
        });
    })
    .catch(error => {
        console.error('Общая ошибка:', error);
    });