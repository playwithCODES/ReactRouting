import React from 'react'
import { Outlet } from 'react-router-dom'

const Mocktests = () => {
  return (
    <div>
      Mock-tests section
      <Outlet/>
    </div>
  )
}

export default Mocktests

