import { useNavigate } from 'react-router-dom'
import './Auth.css'
import { useState, type FormEventHandler } from 'react'
import useUserStore from '../../../store/userStore'
import { useShallow } from 'zustand/shallow'

const SignInPage = () => {
    const navigate = useNavigate()
    const {signIn, currentUser} = useUserStore(useShallow(state => ({
        currentUser: state.currentUser,
        signIn: state.signIn})))

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const onHandleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
        try {
             e.preventDefault()
             if(email.trim() && password.trim()){
                 const status = signIn(email, password)
                if(status){
                    navigate('/home')
                }
                else{
                    console.log('Авторизация прошла неуспешно');
                    
                }
                
             }
        } catch (error) {
            console.log(error);
            
        }
    }

   
    

    return(
        <>
        <div className="block">
        <div className="sign-in-page">
                <form onSubmit={onHandleSubmit} className="sign-in-form">
                    <h1>Авторизация</h1>
                    <div className="input-container">
                        <input 
                        type="email"  
                        value={email} 
                        onChange={(e) => {setEmail(e.target.value)}}
                        placeholder="Введите электронную почту"/>
                    </div>
                    <div className="input-container">
                        <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => {setPassword(e.target.value)}}
                        placeholder="Введите пароль"/>
                    </div>
                    <p>Забыли пароль?</p>
                     <p onClick={() => {navigate('/signup')}}>Еще нет аккаунта?</p>
                    <button className="sign-in-btn" type='submit'>Войти</button>
                </form>
            </div>
        </div>
           
        </>
    )
}

export default SignInPage