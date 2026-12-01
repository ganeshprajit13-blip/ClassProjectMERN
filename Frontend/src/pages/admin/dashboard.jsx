import React, { useEffect, useState } from 'react';
import API from '../../component/api';
function Admindashboard() {
    const [userData, setUserData] = useState([]);

    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/get");
                if (response.data.success === true) {
                    setUserData(response.data.users);
                } else {
                    console.error(response.data.message);
                }
            } catch (error) {
                console.error(error);
            }
        };
        getdata();
    }, []);

    return ( 
        <div>
            <h1>Admin Dashboard</h1>
            <table>
                <thead>
                    <tr>
                        <th>S.no</th>
                        <th>user</th>
                        <th>name</th>
                        <th>email</th>
                        <th>age</th>
                    </tr>
                </thead>
                <tbody>
                    {userData.map((user, index) => (
                        <tr key={user._id}>
                            <td>{index + 1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
     );
}

export default Admindashboard;