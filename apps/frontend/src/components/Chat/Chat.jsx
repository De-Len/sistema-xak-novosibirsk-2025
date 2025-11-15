// src/components/Chat/Chat.jsx
import React, {useEffect, useRef, useState} from 'react';
import {Button} from 'primereact/button';
import {InputText} from 'primereact/inputtext';
import {Card} from 'primereact/card';
import {Avatar} from 'primereact/avatar';
import styles from './Chat.module.css';

const Chat = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Привет! Как дела?",
            time: "12:30",
            isUser: false,
            status: "delivered"
        },
        {
            id: 2,
            text: "Привет! Все отлично, спасибо! А у тебя?",
            time: "12:31",
            isUser: true,
            status: "read"
        },
        {
            id: 3,
            text: "Тоже все хорошо. Хотел спросить про проект...",
            time: "12:32",
            isUser: false,
            status: "delivered"
        }
    ]);

    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            const message = {
                id: messages.length + 1,
                text: newMessage,
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
                isUser: true,
                status: 'sent'
            };

            setMessages(prev => [...prev, message]);
            setNewMessage('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className={styles.chat}>
            <Card className={styles.chat__card} shadow="medium">
                <div className={styles.chat__header}>
                    <h3 className={styles.chat__title}>
                        Чат поддержки
                    </h3>
                </div>

                <div className={styles.chat__messages}>
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`${styles.chat__message} ${
                                message.isUser ? styles.chat__message_user : styles.chat__message_other
                            }`}
                        >
                            {!message.isUser && (
                                <Avatar
                                    size="small"
                                    className={styles.chat__avatar}
                                    name="Support"
                                />
                            )}

                            <div className={styles.chat__messageContent}>
                                <div className={styles.chat__messageBubble}>
                                    <p className={styles.chat__messageText}>
                                        {message.text}
                                    </p>
                                </div>

                                <div className={styles.chat__messageMeta}>
                                    <p className={styles.chat__time}>
                                        {message.time}
                                    </p>
                                    {message.isUser && (
                                        <div className={`${styles.chat__status} ${
                                            styles[`chat__status_${message.status}`]
                                        }`}>
                                            {message.status === 'read' ? '✓✓' : '✓'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef}/>
                </div>

                <div className={styles.chat__inputContainer}>
                    <InputText
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Введите сообщение..."
                        className={styles.chat__input}
                        multiline
                        maxRows={3}
                    />
                    <Button
                        onClick={handleSendMessage}
                        className={styles.chat__sendButton}
                        disabled={!newMessage.trim()}
                        icon="send"
                    >
                        Отправить
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default Chat;