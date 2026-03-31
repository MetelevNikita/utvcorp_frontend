import { Routes, Route } from 'react-router'
import './App.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// components

import Main from './main'
import LoginPage from './components/login/Login-page'
import Registration from './components/login/Registration'
import ModalPageAuth from './components/modalpage/Modal-page-auth'

// img

import dislike from './asset/dislike.svg'
import like from './asset/like.svg'

// fn


const App = () => {

  const navigate = useNavigate()

  const [auth, setAuth] = useState(false)
  const [modalAuth, setModalAuth] = useState(true)
  const [modalPassAuth, setModalPassAuth] = useState(true)
  const [modalPassRepeat, setModalPassRepeat] = useState(true)
  const [authOk, setAuthOk] = useState(true)
  const [authEmail, setAuthEmail] = useState('')


  return(


    <>
    <Routes>

      <Route path={'/'} element={<LoginPage isAuth={{auth, setAuth}}></LoginPage>}></Route>
      <Route path='/registration' element={<Registration />}></Route>
      <Route path={'/main/*'} element={<Main authEmailLog={{authEmail, setAuthEmail}} isAuth={{auth, setAuth}}></Main>}></Route>

    </Routes>


    {(modalAuth === false) ? <ModalPageAuth ModalPageAuth={{modalAuth, setModalAuth}} ModalPassAuth={{modalPassAuth, setModalPassAuth}} AuthOk={{authOk, setAuthOk}} ModalPassRepeat={{modalPassRepeat, setModalPassRepeat}} modalDislikeImg={dislike} modalDislikeTitle={'Заполните все поля'} modalBtnTitle={'заново'}/> : <></>}

    {(modalPassAuth === false) ? <ModalPageAuth ModalPageAuth={{modalAuth, setModalAuth}} ModalPassAuth={{modalPassAuth, setModalPassAuth}} AuthOk={{authOk, setAuthOk}} ModalPassRepeat={{modalPassRepeat, setModalPassRepeat}} modalDislikeImg={dislike} modalDislikeTitle={'Пароли не совпадают попробуйте еще раз'} modalBtnTitle={'заново'}/> : <></>}


    {(authOk === false) ? <ModalPageAuth ModalPageAuth={{modalAuth, setModalAuth}} ModalPassAuth={{modalPassAuth, setModalPassAuth}} AuthOk={{authOk, setAuthOk}} ModalPassRepeat={{modalPassRepeat, setModalPassRepeat}} modalDislikeImg={like} modalDislikeTitle={'регистрация прошла успешно'} modalBtnTitle={'продолжить'}/> : <></>}


    {(modalPassRepeat === false) ? <ModalPageAuth ModalPageAuth={{modalAuth, setModalAuth}} ModalPassAuth={{modalPassAuth, setModalPassAuth}} AuthOk={{authOk, setAuthOk}} ModalPassRepeat={{modalPassRepeat, setModalPassRepeat}} modalDislikeImg={dislike} modalDislikeTitle={'Данный email занят другим пользователем'} modalBtnTitle={'продолжить'}/> : <></>}


    </>


  )
}


export default App