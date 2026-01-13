import { useState } from 'react'
import type { KeyboardEvent } from 'react';
import { v4 as uuidv4 } from 'uuid';
// import moment from 'moment'
import './MessageInput.css'
import useChatStore from '../../../store/chatStore';
import useMessageStore from '../../../store/messageStore';
import useUserStore from '../../../store/userStore';

export const MessageInput = () => {
  const {currentUser} = useUserStore()
    const {currentChat, changeLastUpdatedChat, updateLastMessages} = useChatStore()
    const {sendMessage } = useMessageStore()
    const [text, setText] = useState('')
    const send = () => {
      if(text.trim() && currentChat && currentUser){
          const message = {
            id: uuidv4(),
            chatId: currentChat.id,
            text,
            ownerId: currentUser?.id,
            time:new Date()
        }
      
      sendMessage(message)
      changeLastUpdatedChat(currentChat.id)
      updateLastMessages(currentChat.id, message.id)
      setText('')
      }
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          send();
        }
      };
    
  return (
    <div className="message-input">
      <div className="input-container">
        <input 
          type="text" 
          placeholder="Введите сообщение..."
          className="text-input"
          value={text}
          onChange={(e) => (setText(e.target.value))}
          onKeyDown={handleKeyDown}
        />
        <button className="send-button" onClick={send}>
          ➤
        </button>
      </div>
    </div>
  )
}