
import { useState } from 'react'
import {Container, Row, Col } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'

// functions

import { dataFunction } from '../../functions/dataFunction'

// components

import MyButton from '../UI/MyButton'
import MyButtonBack from '../UI/MyButtonBack'
import MyInput from '../UI/MyInput'


// img

import qrCode from './../../asset/qr-code.svg'

const Registration = () => {

  const navigate = useNavigate()

  const [user, setUser] = useState({
    email: '',
    password: '',
    repeatPassword: '',
    name: '',
    lastName: '',
    telegramId: ''
  })


  const createNewUser = async (user) => {

      console.log("USER ", user)

      console.log('Регистрация')

      const createUser = await dataFunction(
          '/api/v1/users',
          'POST',
          user,
          'Пользовательно успешно создан',
          'Ошибка создания пользователя',
      )

      console.log(createUser)

      if (!createUser.success) {
        alert(`Ошибка создания пользователя ${createUser.message}`)
        return
      }

      alert(createUser.message)
      navigate('/')

  }


  return (

    <Container>
      <Row md={12} className='d-flex justify-content-center align-items-center vh-100'>

          <Col md={6} xs={12} className='d-flex flex-column justify-content-center align-items-center'>

          <Col style={{width: '100%', textAlign: 'center', textTransform: 'uppercase', fontSize: '28px', fontWeight: 'bold'}}>Форма регистрации на портале</Col>

          <Col md={12} sm={12} xs={12} className='mt-3'>
            <MyInput style={{width: '100%'}} placeholder={'Имя'} value={user.name} onChange={(e) => {setUser({...user, name: e.target.value})}}></MyInput>
          </Col>

          <Col md={12} sm={12} xs={12} className='mt-3'>
            <MyInput style={{width: '100%'}} placeholder={'Фамилия'} value={user.lastName} onChange={(e) => {setUser({...user, lastName: e.target.value})}}></MyInput>
          </Col>

          <Col md={12} sm={12} xs={12} className='mt-3'>
            <MyInput style={{width: '100%'}} placeholder={'Почта для входа'} value={user.email} onChange={(e) => {setUser({...user, email: e.target.value})}}></MyInput>
          </Col>

          <Col className='mt-3' style={{fontSize: '12px', width: '100%'}}>Telegram ID обязателен для получяения сообщения об изменения статуса вашей заявки при заявке на съёмку</Col>

          <Col md={12} sm={12} xs={12} className='mt-1'>
            <MyInput style={{width: '100%'}} placeholder={'Телеграм ID'} value={user.telegramId} onChange={(e) => {setUser({...user, telegramId: e.target.value})}}></MyInput>
          </Col>

          <Col md={12} sm={12} xs={12} className='mt-3'>
            <MyInput type={'password'} style={{width: '100%'}} placeholder={'Пароль'} value={user.password} onChange={(e) => {setUser({...user, password: e.target.value})}}></MyInput>
          </Col>

          <Col md={12} sm={12} xs={12} className='mt-3'>
            <MyInput type={'password'} style={{width: '100%'}} placeholder={'Повтор пароля'} value={user.repeatPassword} onChange={(e) => {setUser({...user, repeatPassword: e.target.value})}}></MyInput>
          </Col>



          <Col md={12} sm={12} xs={12} className='d-flex justify-content-center flex-md-row flex-column'>

            <Col md={6} sm={12} xs={12} style={{textAlign: 'center'}} className='d-flex justify-content-center align-items-center flex-column mt-3'>
              <Col className='mt-2'>Для получения сообщений о статусе вашей съёмки в отделе операторов добавьте телеграм Бота</Col>
              <Col className='mt-2'><Link to={'@UTV_EDITORS_BOT'}>@UTV_EDITORS_BOT</Link></Col>
            </Col>

            <Col md={6} sm={12} xs={12} className='d-flex justify-content-center align-items-center mt-3'><img style={{width: '120px'}} src={qrCode} alt="" /></Col>

          </Col>


          <Col md={12} sm={12} xs={12} className='d-flex flex-md-row flex-column'>

            <Col md={6} sm={12} xs={12} className='mt-3'><MyButton onClick={() => {createNewUser(user)}}>Создать</MyButton></Col>
            <Col md={6} sm={12} xs={12} className='mt-3'><MyButtonBack onClick={() => {navigate('/')}}>Назад</MyButtonBack></Col>

          </Col>

          </Col>

      </Row>
    </Container>







  )
}

export default Registration