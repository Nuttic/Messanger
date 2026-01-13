import { useNavigate } from "react-router-dom"
import useUserStore from "../../../store/userStore"
import { MainContent } from "../../layout/mainContent/MainContent"
import { Sidebar } from "../../layout/sideBar/Sidebar"
import './HomePage.css'

const HomePage = () => {

  const {currentUser} = useUserStore()
  const navigate = useNavigate()

  console.log(currentUser);
  
return(
    <>
    {currentUser ? (
       <div className="main-container">
      <Sidebar />
      <MainContent/>
    </div>
    ) : (<div onClick={() => {navigate('/signin')}}>Ошибка</div>)}
     </>
   
)
}


export default HomePage