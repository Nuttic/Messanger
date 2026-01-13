import { useState } from "react"
import useChatStore from "../../../store/chatStore"
import useMessageStore from "../../../store/messageStore"
import './ChatSettings.css'
import useUserStore from "../../../store/userStore"

type ChatSettingsProps = {
    setActive (): void;
}


const ChatSettings: React.FC<ChatSettingsProps> =({setActive}) => {
    const {currentChat, changeCurrentChat} = useChatStore()
    const {deleteAllMessages} = useMessageStore()
    const {currentUser, users, changeUserName} = useUserStore()

    const usId = currentChat?.usersId.find(id => id !== currentUser?.id) || 0
    const user = users.find(({id}) => id === usId)
    const [name, setName] = useState(user?.nickname || '')

    if(!currentChat){
        return null
    }
return(
    < >
    <div className="setting-block">
        Settings
        <div className="cf" onClick={() => {deleteAllMessages(currentChat.id)}}>Удалить историю чата</div>
        <div className="cf">Изменить контакт</div>
        <div className="name-input-container">
            <input 
            className="change-name-input"
            value={name}
            onChange={(e) => {setName(e.target.value)}}/>
            <div 
            className="change-button"
            onClick={() => {
                changeUserName(usId, name)
                changeCurrentChat(currentChat.id)
                setActive()
                }}></div>
        </div>
    </div>
    </>
)
}

export default ChatSettings