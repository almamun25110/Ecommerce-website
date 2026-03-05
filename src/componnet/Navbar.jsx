import { ShoppingCart, User } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/images/logo.png";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../features/products/ProductSlice';

function Navbar() {
  let [open, setOpen] = useState(false)
  const dispatch = useDispatch();
  const searchTerm = useSelector((state)=> state.product.searchTerm);

  //cart
  const cartItem = useSelector((state)=> state.cart.items);
  const itemCount = cartItem.reduce((total, item)=> total = item.quantity, 0)

  //use toggle
  let searchData = (e)=>{
    dispatch(setSearchTerm(e.target.value))
  }

  return (
    <header className='bg-white shadow-md'>
      <div className='py-4 shadow-md'>
        <ul className='max-w-6xl mx-auto flex justify-between items-center px-5 md:px-2 md:flex-row relative'>
          <div className='flex gap-7'>
            <li>
              <Link to='/'>Home</Link>
            </li>
            <li>
              <Link to='/'>About</Link>
            </li>
            <li>
              <Link to='/'>FAQs</Link>
            </li>
            <li>
              <Link to='/'>Contact</Link>
              
            </li>
          </div>
          <div className={`${open ? "flex flex-col right-2 top-11 z-10 absolute bg-zinc-50 gap-2 p-4" : "hidden"}`}>
            <li>
              <Link to='/'>Sing Up</Link>
            </li>
            <li>
              <Link to='/'>My Account</Link>
            </li>
          </div>
          <div>
            <User size='40' onClick={()=>setOpen(!open)} className='bg-gray-200 p-2 rounded text-black cursor-pointer'/>
          </div>
        </ul>
      </div>
      <nav className='max-w-6xl mx-auto flex justify-between items-center flex-wrap px-2 py-3'>
        <div className='flex items-center'>
          <Link to='/'>
            <img src={logo} alt=''/>
          </Link>
        </div>
        <form className='w-1/2 sm:block hidden'>
          <input type='text'
          placeholder='Search Product' 
          className='bg-zinc-100 border border-zinc-200 rounded-md focus:outline-none p-2 w-full'
          value={searchTerm}
          onChange={searchData}
          />
        </form>
          <div className='relative'>
          <Link to="/cart">
          <ShoppingCart size={50} className='bg-gray-100 cursor-pointer py-2 px-3 rounded-full'/>
          {itemCount > 0 && <span className=' absolute -top-2 -right-5 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex justify-center items-center'>{itemCount}</span>}
        </Link>
          </div>
      </nav>
    </header>
  )
}

export default Navbar