import moment from '../../../configs/momentConfig'
import useChatStore from '../../../store/chatStore'
import './ChatListItem.css'
import type { MessageType } from '../../../store/messageStore'
import useUserStore from '../../../store/userStore'

type ChatListItemProps = {
  message: MessageType;
}

export const ChatListItem: React.FC<ChatListItemProps> = ({ message}) => {

   const{changeCurrentChat, chats} = useChatStore()
   const {users, currentUser} = useUserStore()
   const chat = chats.find(({id}) => message.chatId === id)
    const user = users.find(user => user.id === chat?.usersId.find(id => id !== currentUser?.id)) || null
console.log(user);

  const formatMessageTime = (messageTime: string | Date) => {
      const now = moment();
      const messageDate = moment(messageTime);
      
      // Проверяем, было ли сообщение вчера или раньше
      if (now.diff(messageDate, 'hours') >= 24 || !messageDate.isSame(now, 'day')) {
        return messageDate.format('DD.MM.YYYY');
      } else {
        return messageDate.format('HH:mm:ss');
      }
};
        
  return (
    <>
    {chat ? 
     ( <div className="chat-list-item" onClick={() => changeCurrentChat(chat.id)}>
      <div className="avatar">
        <img src={user ? user.avatar : ''} alt="" className='avatar-img'/>
      </div>
      <div className="chat-info">
        <div className="chat-item">
          <span className="chat-name">{user ? user.nickname : ""}</span>
          <span className="chat-time">{message ? formatMessageTime(message.time) : moment(new Date()).format('HH:mm:ss')}</span>
        </div>
        <p className="last-message">{message ? message.text : 'the history of this chat has been deleted'}</p>
      </div>
    </div>)
  :(<div></div>)}
  </>
  )
}