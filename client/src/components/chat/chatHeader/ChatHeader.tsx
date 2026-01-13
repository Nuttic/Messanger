import { useState } from 'react';
import useChatStore from '../../../store/chatStore'
import ChatSettings from '../chatSettings/ChatSettings';
import './ChatHeader.css'
import ModalWindow from '../../ui/modal/Modal';
import useUserStore from '../../../store/userStore';

export const ChatHeader = () => {
    const {currentChat} = useChatStore()
    const {users, currentUser} = useUserStore()
    const user = users.find(user => user.id === currentChat?.usersId.find(id => id !== currentUser?.id)) || null
     const [active, setActive] = useState(false);

  const isActive = () => {
    setActive((prev) => !prev);
  };
  return (
    <div className="chat-header">
       <div className="avatar small">
        <img src={user ? user.avatar : ''} alt="" className='avatar-img'/>
       </div>
        <div className="chat-info">
          <div className="chat-name">{user ? user.nickname : 'Чат не выбран'}</div>
        </div>
      <div className="header-actions">
         <ModalWindow active={active} setActive={setActive}>
          <ChatSettings setActive={isActive}/>
         </ModalWindow>
        <button onClick={isActive} >⋮</button>
      </div>
    </div>
  )
}