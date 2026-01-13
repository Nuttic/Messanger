import './MainContent.css'
import { ChatHeader } from '../../chat/chatHeader/ChatHeader'
import { MessageList } from '../../chat/messageList/MessageList'
import { MessageInput } from '../../chat/messageInput/MessageInput'
import useChatStore from '../../../store/chatStore'

export const MainContent = () => {
    const {currentChat} = useChatStore()
  return (
    <>{currentChat ? 
   ( <div className="main-content">
      <ChatHeader />
      <MessageList />   
      <MessageInput />
    </div> ): 
      ( <div className="main-content">
       <MessageList />
       </div>
   )}
     
    </>
   
  )
}