import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/footer/Footer'
import Home from './components/home/Home'
import Navbar from './components/navbar/Navbar'
import Cadastro from './pages/cadastro/Cadastro'
import ListaCategorias from './components/categoria/listacategorias/ListaCategorias'
import FormCategoria from './components/categoria/formcategoria/FormCategoria'
import DeleteCategoria from './components/categoria/deletecategoria/DeleteCategoria'

function App() {

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <div className='min-h-[80vh]'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/home' element={<Home />} />
        <Route path='/cadastro' element={<Cadastro />} />
        <Route path="/categoria" element={<ListaCategorias />} />
        <Route path="/cadastrarcategoria" element={<FormCategoria />} />
        <Route path="/editarcategoria/:id" element={<FormCategoria />} />
        <Route path="/deletarcategoria/:id" element={<DeleteCategoria />} />
      </Routes>
      </div>
      <Footer />
      </BrowserRouter>
    </>  
  )
}

export default App
