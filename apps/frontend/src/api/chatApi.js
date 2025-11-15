// src/api/chatApi.js
// Mock API для имитации работы с бэкендом
export const chatApi = {
    // Получение истории сообщений
    getMessages: async (chatId) => {
        // Имитация задержки сети
        await new Promise(resolve => setTimeout(resolve, 300));

        return {
            success: true,
            data: [
                {
                    id: 1,
                    text: "Добро пожаловать в чат поддержки!",
                    time: "12:00",
                    isUser: false,
                    status: "delivered",
                    sender: "support"
                }
            ]
        };
    },

    // Отправка сообщения
    sendMessage: async (message) => {
        await new Promise(resolve => setTimeout(resolve, 200));

        return {
            success: true,
            data: {
                id: Date.now(),
                ...message,
                status: 'sent'
            }
        };
    },

    // Подписка на новые сообщения (WebSocket имитация)
    subscribeToMessages: (chatId, callback) => {
        const interval = setInterval(() => {
            // Имитация получения сообщений от поддержки
            if (Math.random() > 0.8) {
                callback({
                    id: Date.now(),
                    text: "Чем еще могу помочь?",
                    time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
                    isUser: false,
                    status: "delivered"
                });
            }
        }, 5000);

        return () => clearInterval(interval);
    }
};