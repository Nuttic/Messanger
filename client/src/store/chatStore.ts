import { create } from 'zustand'
// import { v4 as uuidv4 } from 'uuid';

export type Chat = {
  id: number;
  usersId: number[];
  lastMessageId: number;
}


type ChatStore = {
  currentChat: Chat | null;
  lastUpdatedChat: Chat | null;
  chats: Chat[];
  updateLastMessages(chatId: number, messageId:number | string): void;
  changeCurrentChat(chatId: number): void;
  changeLastUpdatedChat(chatId: number): void;
  changeChatName(chatId: number, newName: string): void;
}



const useChatStore = create<ChatStore>((set) => ({
  currentChat: null,
  lastUpdatedChat: null,
  chats:[ {
    id: 1,
    usersId: [1,2],
    lastMessageId: 45678,
  },
 {
    id: 2,
    usersId: [1,3],
    lastMessageId: 45690,
  },
],

  // updateLastMessages:(chatId, message) => set((state) => ({chats: chats.map((chat) => (state.messages.findLast(message => chat.id === message.chatId)))})),
  updateLastMessages: (chatId: number, messageId: number) => {
  set((state) => ({
    chats: state.chats.map((chat) =>
      chat.id === chatId ? { ...chat, lastMessageId: messageId } : chat
    )
  }))
},
  changeCurrentChat: (chatId) => set((state) => ({ currentChat: state.chats.find(({id})=> id === chatId) })),

  changeLastUpdatedChat:(chatId) => set((state) => ({ lastUpdatedChat: state.chats.find(({id})=> id === chatId) })),

  changeChatName: (chatId: number, newName: string) => {
  set((state) => ({
    chats: state.chats.map((chat) =>
      chat.id === chatId ? { ...chat, name: newName } : chat
    )
  }))
}
}))

export default useChatStore