import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API from '../component/api';

function Login() {
  const [logindata,setLogindata]=useState({
    email:"",
    password:""
  })
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate=useNavigate();

  function handlechange(e){
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })

  }
  const formsubmit=async(event)=>{
    event.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);
    try {
      const response = await API.post("/api/users/login", logindata);
      if (response.data.success === true) {
        navigate("/dashboard", { state: response.data.message });
      } else {
        setSubmitError(response.data.message || "Login failed. Please try again.");
      }
    } catch (error) {
      setSubmitError(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Unable to log in. Check your connection and try again."
          : "Unable to log in. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  return(
  <div className="h-screen bg-white-100 flex justify-center items-center">
    <form onSubmit={formsubmit} className="bg-white p-2 rounded-lg shadow-md w-80 flex flex-col gap-3">
      <h1 className="font-bold text-center">LOGIN</h1>
      <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange}
      className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400"/>
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange}
     className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-black-400"/>
      {submitError && <p role="alert" className="text-red-500 text-sm">{submitError}</p>}
      <button type="submit" disabled={isSubmitting} className="bg-blue-500 text-black p-2 rounded hover:bg-green-700 font-semibold disabled:opacity-50">
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  </div>
  )
}

export default Login