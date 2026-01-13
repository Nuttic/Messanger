import { useState } from 'react'
import './SearchBar.css'
import useChatStore from '../../../store/chatStore'
import type { Chat } from '../../../store/chatStore'

export const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('')
  // const {}
  const { chats, changeCurrentChat } = useChatStore()

  // const filteredChats = chats.filter(chat =>
  //   chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  // )

  const handleChatSelect = (chat: Chat) => {
    changeCurrentChat(chat.id)
    setSearchTerm('')
  }
  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder="Поиск или новый чат..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
       {searchTerm && (
        <div className="search-results">
          {/* {filteredChats.length > 0 ? (
            filteredChats.map(chat => (
              <div
                key={chat.id}
                className="search-result-item"
                onClick={() => handleChatSelect(chat)}
              >
                {chat.name}
              </div>
            ))
          ) : (
            <div className="no-results">Чаты не найдены</div>
          )} */}
        </div>
      )}
    </div>
  )
}