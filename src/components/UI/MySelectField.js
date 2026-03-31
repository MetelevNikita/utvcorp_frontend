import React from 'react'
import { useState } from 'react'

// css

import './MySelectField.css'

const MySelectField = ({arr, data, onChange}) => {


  const currentState = Array.from(new Set(data)) ?? []

  console.log(currentState)


  return (

    <div className='select-question-box'>


      <select className='select-input' value={data} onChange={onChange}>
        <option disabled value={""}>Выберите значение</option>
        {arr.map((item) => {
          return <option key={item.id} value={item.label}>{item.label}</option>
        })}
      </select>

      <div className='select-select-values-wrapper'>

        {(currentState.length >= 1) && currentState.map((item) => {

          return (
            <div className='select-select-value-item'>
              {item}
            </div>
          )
        })}

      </div>

    </div>

  )
}

export default MySelectField
