import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'
// axios kee wja se hum api call kr payen ge
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/create-post' element={<CreatePost></CreatePost>}></Route>
        <Route path='/feed' element={<Feed></Feed>}></Route>
      </Routes>
    </Router>
  )
}

export default App