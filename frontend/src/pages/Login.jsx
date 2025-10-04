import React, { useEffect, useState } from 'react'
import api from '../api';

const Login = () => {

    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);

    const printVariables = () => {
        console.log(username)
        console.log(password)
    }

    // useEffect(printVariables,[username,password])

    const login = () => {
        // printVariables()
        api.post('/api/auth/login/',{"username" : username, "password" : password})
        .then((response) => {
            // console.log(response.data);
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('refreshToken', response.data.refresh);
            setUsername('')
            setPassword('')
        })
        .catch((error) => {
            console.log(error)
        })
    }

    return (
        <>  
            <div>
                <label htmlFor="username">Username : </label>
                <input type="text" id='username' placeholder='Enter username' onChange={ e => setUsername(e.target.value) }/> 
            </div>
            <div>
                <label htmlFor="password">Password : </label>
                <input type="password" id='password' placeholder='Enter password' onChange={ e => setPassword(e.target.value) }/>
            </div>
            <button onClick={login}>Login</button>
        </>
    )
}

export default Login