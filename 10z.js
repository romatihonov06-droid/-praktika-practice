async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const signal = controller.signal;
    const timeoutId = setTimeout(() => {
        controller.abort();
    }, timeout);

    try {
        console.log(`🔄 Загрузка данных: ${url}`);
        console.log(`⏰ Таймаут: ${timeout}ms`);
        
        const response = await fetch(url, { signal });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('✅ Данные успешно получены');
        return data;
        
    } catch (error) {
        clearTimeout(timeoutId);
        
        if (error.name === 'AbortError') {
            throw new Error(`Запрос отменен: превышено время ожидания (${timeout}ms)`);
        }
        
        throw new Error(`Ошибка загрузки: ${error.message}`);
    }
}

async function example() {
    const apiUrl = 'https://jsonplaceholder.typicode.com/posts/1';
    
    try {
        console.log('Тест : Нормальный запрос ');
        const data = await fetchWithTimeout(apiUrl, 3000);
        console.log('Полученные данные:', data);
        
    } catch (error) {
        console.error('❌ Ошибка:', error.message);
    }
}
example();