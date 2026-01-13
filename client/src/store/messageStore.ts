import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid';


export type MessageType = {
  id: string | number;
  chatId: number;
  text: string;
  ownerId: number | string;
  time: Date;
}


type MessageStore = {
  messages: MessageType[];
  sendMessage(message: MessageType): void;
  deleteAllMessages(chatId: number): void;
}


const useMessageStore = create<MessageStore>((set) => ({
  
  messages:[ 
        { id: uuidv4(), chatId:1, text: "Как дела?", ownerId: 1, time: new Date("December 17, 1995 03:24:00") },
        { id: uuidv4(),chatId:1, text: "Все отлично, сижу в тюрьме", ownerId: 2, time: new Date("December 17, 1995 03:26:00") },
        { id: 45678,chatId:1, text: "👍", ownerId: 1, time:new Date("December 17, 1995 03:28:00") },
        { id: uuidv4(),chatId:2, text: "gnifrjed?", ownerId: 1, time:new Date("December 17, 1995 04:20:00")  },
        { id: uuidv4(),chatId:2, text: "grkbn tribntri", ownerId: 3, time:new Date("December 17, 1995 04:23:00")  },
        { id: 45690,chatId:2, text: "nhgjbmkfvdcs", ownerId: 1, time:new Date("December 17, 1995 04:43:00")  },
        { id: uuidv4(),chatId:3, text: "adsfghjn", ownerId: 2, time:new Date("December 17, 1995 12:58:00")  },
        { id: uuidv4(),chatId:3, text: "dsfghjkl,l./", ownerId: 3, time:new Date("December 17, 1995 12:59:00") },
        { id: 45634,chatId:3, text: "EZrxtcygvhbju", ownerId: 2, time:new Date("December 17, 1995 13:01:00") }
  ],
  
  sendMessage: (message) => set((state) => ({messages: [...state.messages, message]})),
  deleteAllMessages: (chatId) => set((state) => ({
    messages: state.messages.filter(message => message.chatId !== chatId),
    // lastChatMessages:state.lastChatMessages.map()
  })),
  
}))

export default useMessageStore
