import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import Navbar from './componnet/Navbar'
import { Provider } from 'react-redux'
import { store } from './App/Store'

function App() {

  return (
   <Provider store={store}>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<ProductDetails/>}/>
      </Routes>
    </BrowserRouter>
   </Provider>
  )
}

export default App
