import { useState } from "react"
import { heroSectionData } from '../assets/assets';
import { BikeIcon } from "lucide-react";


const Login = () => {
  const [isLoginState,setIsLoginState]=useState(true);
   const[name,setName]=useState("");
   const[password,setPassword]=useState("");
   const[email,setEmail]=useState("");
   const[loading,setLoading]=useState(false);

   const handleSubmit=async(e: React.SubmitEvent)=>{
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href="/"
    }, 1000);
   }
  return (
    <div className="min-h-screen flex">
    {/* left side */}
    <div className="hidden lg:flex lg:w-1/2 bg-app-green relative items-center
    justify-center">
    <img className="absolute inset-0 object-cover h-full bg-center opacity-10" src={heroSectionData.hero_image} alt="" />
    <div className="relative text-center px-12">
      <h2 className="text-4xl font-semibold text-white mb-4">Welcome back to Instacart</h2>
      <p className="text-white/60 font-serif text-xl max-w-sm mx-auto" >Fresh Groceries and organic procedure,delivered to your doorstep.</p>
    </div>
    
    </div>
    {/* right side */}
    <div> 
      <div className="w-full max-w-md">
      {/* form header message */}
      <div className="">
        <link to="/" className="">
        <BikeIcon/>
        <span></span>
        </link>
      </div>
      </div>
    </div>
    </div>
  )
}

export default Login