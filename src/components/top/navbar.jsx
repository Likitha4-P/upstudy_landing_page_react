import {ChevronDown,CircleUser,Search,ShoppingCart} from 'lucide-react'

const navbar = () => {
  return (
    <nav className="flex justify-between items-center px-10 ">
      <div className="flex justify-center items-center">
        <img src="/upstudy_logo.jpg" alt="upstudy" className="w-[84px] h-[74px] object-cover"/>
        <p className="font-bold">UPSTUDY</p>
      </div>
      <div className='flex justify-center items-center gap-3 font-bold'>
        <div className='flex justify-center items-center gap-1'><p className='text-[#58d2d8f2]'>Home</p><ChevronDown className='mt-2'/></div>
        <div className='flex justify-center items-center gap-1'><p>Courses</p><ChevronDown className='mt-2'/></div>
        <div className='flex justify-center items-center gap-1'><p>Pages</p><ChevronDown className='mt-2'/></div>
        <div className='flex justify-center items-center gap-1'><p>Shop</p><ChevronDown className='mt-2'/></div>
        <div className='flex justify-center items-center gap-1'><p>Blog</p><ChevronDown className='mt-2'/></div>
        <div className='flex justify-center items-center gap-1'><p>Contact</p></div>
        
      </div>
      <div className='flex justify-center items-center gap-2'>
        <div className='flex justify-center items-center gap-1'><CircleUser color="#58d2d8f2" /><p className='font-bold'>Login</p></div>
        <p className='text-2xl text-gray-400'>|</p>
        <Search />
        <p className='text-2xl text-gray-400'>|</p>
        <ShoppingCart />
      </div>
    </nav>
  )
}

export default navbar
