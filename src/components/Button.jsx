import React from 'react'

const Button = ({text, className, onClick}) => {
  return (
    <div className={`${className} hover:scale-105 active:scale-95 transition-transform duration-200 shadow-lg drop-shadow-2xl`} onClick={onClick} >
      {text}
    </div>
  )
}

export default Button
