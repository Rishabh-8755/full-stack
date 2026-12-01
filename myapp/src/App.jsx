import Register from './Register'
import Home from'./routing/Home'
import About from'./routing/About'
import Contract from './routing/Contract'
import Navbar from './routing/Navbar'
import "./App.css"
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
function App() {

  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contract' element={<Contract/>}/>
      <Route path='/register' element={<Register/>}/>
    </Routes>

    </BrowserRouter>
    )
}
exportdefault App;

