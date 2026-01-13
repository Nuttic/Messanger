import './MessageList.css'
import { Message } from '../message/Message'
import useChatStore from '../../../store/chatStore'
import useMessageStore from '../../../store/messageStore'
import { useEffect, useRef, useState } from 'react'

export const MessageList = () => {
  const {currentChat} = useChatStore()
  const {messages} = useMessageStore()
  const chatRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  useEffect(() => {
        if (autoScroll && chatRef.current) {
            chatRef.current.scrollTo({
                top: chatRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages, autoScroll]);

     const handleScroll = () => {
        if (chatRef.current) {
            const { scrollTop, scrollHeight, clientHeight } = chatRef.current;
            const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
            setAutoScroll(isAtBottom);
        }
    };

  return (
    <div className="message-list"  ref={chatRef} onScroll={handleScroll}>
      {currentChat ? messages.filter(({chatId})=> chatId === currentChat.id).map(message => (
        <Message key={message.id} message={message} />
      )) : <div></div>}
    </div>
  )
}