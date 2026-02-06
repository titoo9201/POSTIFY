import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Createpost from './pages/Createpost'
import Feedpage from './pages/Feedpage'
import Home from './pages/Home'
const App = () => {
  return (
   <Router>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/create-post' element={<Createpost />} />
      <Route path='/get-posts' element={<Feedpage />} />

    </Routes>
   </Router>
  )
}

export default App
