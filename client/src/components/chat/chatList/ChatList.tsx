import './ChatList.css'
import { ChatListItem } from '../chatListItem/ChatListItem'
import useChatStore from '../../../store/chatStore'
import { memo } from 'react'
import type { MessageType } from '../../../store/messageStore'
import useMessageStore from '../../../store/messageStore'
import useUserStore from '../../../store/userStore'
import { useNavigate } from 'react-router-dom'


type SortLastMessages = {
  chatId: number;
  lastMessage: MessageType;
}
export const ChatList = memo(() => {

  const navigate = useNavigate()
  const {logOut, currentUser} = useUserStore()
  const {chats} = useChatStore()
  const {messages} = useMessageStore()
  const myChats = currentUser ? chats.filter(chat => chat.usersId.includes(currentUser?.id)) : []
const sortLastMessages = ( arr: SortLastMessages[]): SortLastMessages[] => arr.slice().sort((a, b) => 
      new Date(b.lastMessage.time).getTime() - new Date(a.lastMessage.time).getTime()
    )


const sortedLastChatMessages = sortLastMessages(
    myChats
      .map((chat) => ({
        chatId: chat.id,
        lastMessage: messages.find((message) => message.id === chat.lastMessageId)
      }))
      .filter((item): item is SortLastMessages => item.lastMessage !== undefined)
  )

  const logout = () => {
    logOut()
    navigate('/')
  }

  console.log(currentUser);
  

  return (
    <div className="chat-list">
      {sortedLastChatMessages.map(({chatId, lastMessage}) => (
       lastMessage ? (<ChatListItem key={chatId} message={lastMessage} />) :  (<div key={chatId}></div>) 
      ))}
      <div className="add-chat-btn">
        <p>Добавить чат</p>
        </div>
      <div onClick={() => {logout()}}>LOG OUT</div>
    </div>
  )
})