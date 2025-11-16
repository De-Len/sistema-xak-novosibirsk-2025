import React, {useEffect, useRef, useState} from 'react';
import {Button} from 'primereact/button';
import {InputText} from 'primereact/inputtext';
import {Card} from 'primereact/card';
import {Avatar} from 'primereact/avatar';
import styles from './Chat.module.css';
import {useNavigate} from 'react-router-dom';
import {sendChatMessage} from '../../api/chatApi';
import {getStoredToken} from '../../utils/auth';

const Chat = () => {
  const navigate = useNavigate();

  const token = getStoredToken();

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatId, setChatId] = useState(null);
  const [loading, setLoading] = useState(true);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // === 1. Получаем первое сообщение от ИИ при загрузке ===
  useEffect(() => {
    async function loadInitialMessage() {
      try {
        const data = await sendChatMessage(token);

        // data.content — текст ИИ
        // data.chat_id — нужен для всех следующих запросов
        setChatId(data.chat_id);

        setMessages([
          {
            id: Date.now(),
            text: data.content,
            time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
            isUser: false,
            status: "delivered"
          }
        ]);
      } catch (err) {
        console.error("Ошибка загрузки первого сообщения:", err);
      } finally {
        setLoading(false);
      }
    }

    loadInitialMessage();
  }, [token]);

  // === 2. Отправка пользовательского сообщения ===
  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const userMsg = {
      id: Date.now(),
      text: newMessage,
      time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
      isUser: true,
      status: 'sent'
    };

    setMessages(prev => [...prev, userMsg]);
    const textToSend = newMessage;
    setNewMessage('');

    try {
      // Отправляем в backend
      const data = await sendChatMessage(token, {
        user_input: textToSend,
        chat_id: chatId
      });

      // Добавляем ответ ИИ
      const botMsg = {
        id: Date.now() + 1,
        text: data.content,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}),
        isUser: false,
        status: 'delivered'
      };

      setMessages(prev => [...prev, botMsg]);

      // Обновляем chat_id (на случай если он меняется)
      setChatId(data.chat_id);

      // === НОВОЕ: проверка is_analysis === true ===
      if (data.is_analysis) {
        navigate('/report', { state: data }); // передаем весь объект
      }

    } catch (err) {
      console.error("Ошибка отправки:", err);
    }

  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (loading) return <h2 style={{padding: 20}}>Загрузка чата…</h2>;

  return (
    <div className={styles.chat}>
      <Card className={styles.chat__card} shadow="medium">
        <div className={styles.chat__header}>
          <h3 className={styles.chat__title}>ИИ-чат</h3>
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
                <Avatar size="small" className={styles.chat__avatar} name="AI"/>
              )}

              <div className={styles.chat__messageContent}>
                <div className={styles.chat__messageBubble}>
                  <p className={styles.chat__messageText}>{message.text}</p>
                </div>

                <div className={styles.chat__messageMeta}>
                  <p className={styles.chat__time}>{message.time}</p>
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
