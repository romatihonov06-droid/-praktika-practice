async function loadDataFromTwoServers() {
    try {
        console.log('1. Начинаем загрузку данных с первого сервера...');
        
        const firstResponse = await fetch('https://jsonplaceholder.typicode.com/users/1');
        
        if (!firstResponse.ok) {
            throw new Error(`Первый сервер вернул ошибку: ${firstResponse.status}`);
        }
        
        const userData = await firstResponse.json();
        console.log('✓ Данные с первого сервера получены:', userData.name);
        
        const userId = userData.id;
        console.log(`2. Используем ID пользователя (${userId}) для второго запроса...`);
        
        const secondResponse = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        
        if (!secondResponse.ok) {
            throw new Error(`Второй сервер вернул ошибку: ${secondResponse.status}`);
        }
        
        const postsData = await secondResponse.json();
        console.log('✓ Данные со второго сервера получены');
        console.log(`Найдено ${postsData.length} постов пользователя`);
        return {
            user: userData,
            posts: postsData
        };
        
    } catch (error) {
        console.error('❌ Ошибка в процессе загрузки:', error.message);
        throw error; 
    }
}
async function main() {
    try {
        console.log(' ПОСЛЕДОВАТЕЛЬНАЯ ЗАГРУЗКА ДАННЫХ \n');
        
        const result = await loadDataFromTwoServers();
        console.log('\n РЕЗУЛЬТАТ ');
        console.log('Пользователь:', result.user.name);
        console.log('Email:', result.user.email);
        console.log('Количество постов:', result.posts.length);
        result.posts.slice(0, 2).forEach((post, index) => {
            console.log(`\nПост ${index + 1}:`);
            console.log(`Заголовок: ${post.title}`);
            console.log(`Текст: ${post.body.substring(0, 50)}...`);
        });
        
    } catch (error) {
        console.error('Главная функция завершилась с ошибкой:', error.message);
    }
}

main();