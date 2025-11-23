import React from 'react'

const Button = ({btnText, className}) => {
  return (
    <button className={`m-3.5 py-3 px-4 rounded-2xl hover:bg-gray-500 ${className}`}>{btnText}</button>
  )
}

export default Button