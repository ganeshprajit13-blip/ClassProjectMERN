import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { registerschema } from "../component/formschema/registerschema"
import { useNavigate } from "react-router-dom";
import API from "../component/api";

function Register() {
    const navigate = useNavigate();
    const [submitError, setSubmitError] = useState("");
    const{register, handleSubmit, formState:{errors, isSubmitting}} = useForm({
        resolver: zodResolver(registerschema)
    })
    const onSubmit1=async(data)=>{
        setSubmitError("");
        try{
            const response=await API.post("/api/users/register",data)
            if(response.data.success==true){
               alert("Registration successful!")
               navigate("/")
            }else{
                setSubmitError(response.data.message || "Registration failed. Please try again.");
            }
        
        }catch(error){
            setSubmitError(error.response?.data?.message || "Unable to register. Please try again.");
        }
    } 
    
    return(
        <div className ="h-screen bg-gray-100 flex justify-center items-center">
            <form onSubmit={handleSubmit(onSubmit1)} className="bg-white p-8 rounded-lg shadow-md w-80 flex flex-col ">
                 <h1 className="font-bold text-center mb-3">REGISTER</h1>
            <input type="text" placeholder="Enter your name:" {...register("name")}
            className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400 mb-3"/>
            <p className="text-red-500 text-sm">{errors.name?.message}
            </p>
            <input type="email" placeholder="Enter your email:" {...register("email")}
            className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400 mb-3"/>
            <p className="text-red-500 text-sm">
                {errors.email?.message}</p>
            <input type="password" placeholder="Enter your password:" {...register("password")}
            className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400 mb-3"/>
            <p className="text-red-500 text-sm">
                {errors.password?.message}</p>
            <input type="number" placeholder="Enter your age:" {...register("age")}
            className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400 mb-3"/>
            <p className="text-red-500 text-sm">
                {errors.age?.message}</p>
            {submitError && <p role="alert" className="text-red-500 text-sm mb-3">{submitError}</p>}
            <button type="submit" disabled={isSubmitting} className="bg-blue-500 text-black p-2 rounded hover:bg-green-700 font-semibold disabled:opacity-50">
                {isSubmitting ? "Submitting..." : "Register"}
            </button>
        </form>
        </div>
    );
}


export default Register;