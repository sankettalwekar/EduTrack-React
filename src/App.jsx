import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Error404 from './components/Error404'
import Header from './components/Header'
import AddStudent from './components/AddStudent'
import UpdateStudent from './components/UpdateStudent'
import DisplayStudent from './components/DisplayStudent'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/student/add' element={<AddStudent />} />
          <Route path='/student/update/:id' element={<UpdateStudent />} />
          <Route path='/student/display' element={<DisplayStudent />} />
          <Route path='*' element={<Error404 />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
