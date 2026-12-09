import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../component/api";
import { jwtDecode } from "jwt-decode";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email: "",
    password: "",
  });

  function handlechange(e) {
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value,
    });
  }

  const handlesubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await API.post("/api/auth/login", logindata);
      if (response.data.success === true) {
        localStorage.setItem("token", response.data.token);
        const decode = jwtDecode(response.data.token);
        console.log(decode);
        if (decode.role === "admin") {
          alert("login success");
          navigate("/admin/dashboard", { state: response.data.user });
        } else {
          alert("login success");
          navigate("/dashboard", { state: response.data.user });
        }
      }
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500 mt-1">
            Please enter your details to sign in
          </p>
        </div>

        <form onSubmit={handlesubmit} className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Email Address
            </label>
            <input
              type="email"
              required
              id="username"
              name="email"
              value={logindata.email}
              onChange={handlechange}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700 mb-1.5"
            >
              Password
            </label>
            <input
              type="password"
              required
              id="password"
              name="password"
              value={logindata.password}
              onChange={handlechange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-lg shadow-sm transition cursor-pointer mt-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;