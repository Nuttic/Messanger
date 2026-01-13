import { useNavigate } from 'react-router-dom'
import './Auth.css'

const SignUpPage = () => {
    const navigate = useNavigate()
    return(
        <>
        <div className="block">
        <div className="sign-in-page">
                <form action="" className="sign-in-form">
                    <h1>Регистрация</h1>
                     <div className="input-container">
                        <input type="text" placeholder="Введите имя пользователя"/>
                    </div>
                    <div className="input-container">
                        <input type="email" placeholder="Введите электронную почту"/>
                    </div>
                    <div className="input-container">
                         <input type="password" placeholder="Введите новый пароль"/>
                    </div>
                      <div className="input-container">
                         <input type="password" placeholder="Повторите пароль"/>
                    </div>
                    <p onClick={() => {navigate('/signin')}}>Уже есть аккаунт?</p>
                    <button className="sign-in-btn">Зарегестироваться</button>
                </form>
            </div>
        </div>
           
        </>
    )
}

export default SignUpPage