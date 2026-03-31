import './form.css'
import { useEffect, useState } from 'react'
import { Container, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import { useLocation } from 'react-router-dom'


// components

import MyButton from '../UI/MyButton'


// json

import formJson from '../../json/techical.json' with { type: 'json' };

// 

import { InputClass } from '../../lib/InputClass'
import { AreaClass } from '../../lib/AreaClass'
import { SelectorClass } from '../../lib/SelectorClass'







const FormTech = ({modalTechLike, modalTechDislike}) => {


  const params = new URLSearchParams(useLocation().search)
  const direction = params.get('direction')

  console.log(direction)



  useEffect(() => {
    const user = sessionStorage.getItem('user')
    setUser(JSON.parse(user))
  }, [])


  const {modalActiveLike, setModalActiveLike} = modalTechLike
  const {modalActiveDislike, setModaActiveDislike} = modalTechDislike

  //

  const [user, setUser] = useState([])
  const [task, setTask] = useState({
    title: '',
    department: '',
    direction: [],
    phone: '',
    place: '',
    type: [],
    description: '',
    columnId: ''
  })


  console.log('USER ', user)
  console.log('TASK ', task)


  async function sendMessage () {

    try {


      const newTask = {
        name: user.name,
        lastName: user.lastName,
        telegramId: user.telegramId,
        title: task.title,
        department: direction,
        direction: direction,
        taskInfo: task
      }

      const responce = await fetch(`/api/v1/task/${direction}`, {
        method: "POST",
        headers: {
          'Content-type': 'applicxatoion/json'
        },

        body: JSON.stringify(newTask)

      })


      const data = await responce.json()
      console.log(data)
      return data
      
    } catch (error) {
      console.error('error', error)
      return error
    }


  } 




  // 

  return(

    <Container>

        <Row>

          {
            formJson.map((item) => {
              if (item.type === 'text') {
                return new InputClass(item.type, item.placeholder).createFied(task[item.value], (e) => setTask({...task, [item.value]: e.target.value}))
              } else if (item.type === 'area') {
                 return new AreaClass(item.type, item.placeholder).createFied(task[item.value], (e) => setTask({...task, [item.value]: e.target.value}))
              } else if (item.type === 'select') {
                return new SelectorClass(item.type, item.placeholder, item.select).createFied(task[item.value], (e) => setTask({...task, [item.value]: [...task[item.value], e.target.value]}))
              } else if (item.type === 'date') {
                return new InputClass(item.type, item.placeholder).createFied(task[item.value], (e) => setTask({...task, [item.value]: e.target.value}))
              }
            })
          }

        </Row>

        <Row className='mt-4 d-flex justify-content-center align-items-center'>
          <Col md={6} sm={12} xs={12} className='d-flex justify-content-center align-items-center mt-2'>
            <MyButton style={{width: 300 + 'px'}} onClick={() => {}}>Создать</MyButton>
          </Col>


          <Col md={6} sm={12} xs={12} className='d-flex justify-content-center align-items-center mt-2'>
          <Link to={'main'}><MyButton style={{width: 300 + 'px'}}>Назад</MyButton></Link>
          </Col>
        </Row>

    </Container>

  )
}


export default FormTech


