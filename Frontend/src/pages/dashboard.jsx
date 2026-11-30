import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../component/api";


function Dashboard(){
    const location=useLocation();
    const[users, setUsers] =useState([]);
    const[error, setError] =useState("");

    useEffect(()=>{
        checkendpoint();
    },[])

    const checkendpoint=async()=>{
        try{
            const response=await API.get("/api/get")
            setUsers(response.data.users || []);
            setError("");
        }catch(error){
            setError(error.response?.data?.message || "Failed to fetch users");
        }
    }

    return (
        <div className="p-6">
            <h1 className="mb-4 text-xl font-bold">Dashboard</h1>
            {location.state && <p className="mb-4">{location.state}</p>}
            {error && <p className="mb-4 text-red-500">{error}</p>}
            <button onClick={checkendpoint} className="mb-4 rounded bg-blue-500 px-4 py-2 text-white">
                Refresh users
            </button>
            {users.map((user) => (
                <div key={user._id} className="mb-2 rounded border p-3">
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p>Age: {user.age}</p>
                </div>
            ))}
        </div>
    );
}
export default Dashboard