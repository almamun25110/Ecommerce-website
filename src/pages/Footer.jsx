import React from "react";
import logo from '../assets/images/logo.png'
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className=" bg-slate-900 shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="min-h-16">
          <div className="flex justify-between items-center flex-col md:flex-row py-7">
            <h2 className="text-4xl font-bold text-white">
              Subscribe Our Newsletter
            </h2>
            <form className=" md:w-1/3 w-full mt-8 md:mt-0 relative">
              <input
                type="text"
                placeholder="Enter Our Email"
                color="white"
                className="bg-white border-none py-3 px-4 rounded focus:outline-none shadow-md w-full"
              />
              <button className="bg-gray-200 py-2 px-4 rounded-full absolute right-3 top-1">
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 text-white py-5">
        <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                <div>
                    <img src={logo} className="my-3"/>
                    <p className="text-md">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Minima quidem odit laborum quae voluptatem laudantium aliquam hic praesentium molestiae numquam
                    </p>
                    <div className="flex items-center gap-5 mt-5">
                        <Facebook size={30} className="bg-white text-black rounded-md p-2 cursor-pointer"/>
                        <Twitter size={30} className="bg-white text-black rounded-md p-2 cursor-pointer"/>
                        <Instagram size={30} className="bg-white text-black rounded-md p-2 cursor-pointer"/>
                        <Youtube size={30} className="bg-white text-black rounded-md p-2 cursor-pointer"/>
                    </div>
                </div>
                <div className="py-5">
                    <h2 className="text-2xl font-semibold my-4">Pages</h2>
                    <ul className="text-md">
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
                    </ul>
                </div>
                <div className="py-5">
                    <h2 className="text-2xl font-semibold my-4">Category</h2>
                    <ul className="text-md">
                        <li>
                            <Link to='/'>Men</Link>
                        </li>
                        <li>
                            <Link to='/'>Woman</Link>
                        </li>
                        <li>
                            <Link to='/'>Kids</Link>
                        </li>
                        <li>
                            <Link to='/'>Youngs</Link>
                        </li>
                    </ul>
                </div>
                <div className="py-5">
                    <h2 className="text-2xl font-semibold my-4">Contact</h2>
                    <div className="text-md">
                    <p>70 Washington Square South, New Yourk, My10012, United States</p>
                    <p>+12345 658 981</p>
                    <p>+12345 658 012</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto text-center text-white py-2">
        <p>Copyright &copy; 2025 onlineITtuts</p>
      </div>
    </footer>
  );
}

export default Footer;
