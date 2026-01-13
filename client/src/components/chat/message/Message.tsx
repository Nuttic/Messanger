import './Message.css'
import moment from '../../../configs/momentConfig';
import type { MessageType } from '../../../store/messageStore';
import useUserStore from '../../../store/userStore';


type MessageProps = {
  message: MessageType;
}
export const Message: React.FC<MessageProps> = ({ message }) => {

  const {currentUser} = useUserStore()
  return (
    <div className={`message ${message.ownerId === currentUser?.id ? 'my-message' : 'their-message'}`}>
      <div className="message-block">
        <p className="message-text">{message.text}</p>
        <span className="message-time">{moment(message.time).format('HH:mm:ss')}</span>
      </div>
    </div>
  )
}