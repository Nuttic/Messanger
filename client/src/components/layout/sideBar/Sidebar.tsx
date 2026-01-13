import './Sidebar.css'
import { SearchBar } from '../../chat/searchBar/SearchBar'
import { ChatList } from '../../chat/chatList/ChatList'

export const Sidebar = () => {
  return (
    <div className="sidebar">
      <SearchBar />
      <ChatList />
    </div>
  )
}