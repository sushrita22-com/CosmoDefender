import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useParams } from 'react-router-dom';

const socket = io('http://localhost:5000');

function Chat() {
  const { id } = useParams();
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    socket.emit('joinRoom', id);
    socket.on('receiveMessage', (msg) => setMessages([...messages, msg]));
  }, [id, messages]);

  const sendMessage = () => {
    socket.emit('sendMessage', { asteroidId: id, message });
    setMessage('');
  };

  return (
    <div>
      <ul>{messages.map((msg, i) => <li key={i}>{msg.message}</li>)}</ul>
      <input value={message} onChange={(e) => set