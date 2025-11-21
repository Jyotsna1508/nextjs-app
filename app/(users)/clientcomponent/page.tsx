'use client';

import { useEffect, useState } from "react";

export default function ClientComponentPage() {
    const [userData, setUserData] = useState([]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => setUserData(data))
        .catch(error => console.error('Error fetching user data:', error));
    }, []);
    return (
        <div className="p-8 flex flex-col items-center">
            <ul>
                {userData && userData.slice(0, 5).map((user: {id: string; name: string; address: string; email: string}) => (
                    <li key={user.id} className="mb-4 p-4 border border-gray-300 rounded w-100">
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
            <button className="bg-gray-800 p-6"
            onClick={()=> alert('testing react client')}>Click me</button>
        </div>
    );
}   