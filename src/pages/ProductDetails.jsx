import React from 'react'
import { ShoppingCart } from 'lucide-react'
import { useDispatch ,useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom'
import { addToCart } from '../features/Cart/CartSlice';

function ProductDetails() {
  const {id}= useParams();
  const dispatch = useDispatch();

  const product = useSelector((state)=>
    state.product.items.find((p)=> p.id === parseInt(id))
  )
  
  if(!product){
    return (
      <div className='max-w-6xl mx-auto px-4 py-3'>
        <div className='text-center'>
          <h2 className='text-2xl font-bold mb-4'>Product Not Found</h2>
          <Link to='/' className='text-blue-600 hover:text-blue-800'>Return To Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className='max-w-6xl mx-auto px-4 py-8'>
      <div>
        <Link to="/" className='mb-8 inline-block hover:text-blue-600'>Back to Products</Link>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
        <div className='shadow-md p-2 rounded-md'>
          <img src={product.image} alt={product.title} className='w-150'/>
        </div>
        <div>
          <h1 className='text-2xl font-bold mb-4'>{product.title}</h1>
          <p className=' text-gray-600 mb-6'>{product.description}</p>
          <div className='mb-6'>
            <span className='text-2xl font-medium'>${product.price}</span>
          </div>
          <div className='mb-6'>
            <h3 className='font-semibold mb-1'>Category</h3>
            <span className='inline-block bg-gray-200 rounded-full px-3 py-1 text-sm'>{product.category}</span>
          </div>
          <button className='w-full md:w-auto bg-zinc-200 px-8 py-3 rounded-md flex justify-center items-center gap-2 hover:bg-zinc-300 cursor-pointer onClick' onClick={()=> dispatch(addToCart(product))}>
            <ShoppingCart/> Add To Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails