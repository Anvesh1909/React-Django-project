import { useState } from "react";
import api from "../api";

const Signup = () => {

    const [firstName, setFirstName ] = useState(null);
    const [lastName, setLastName ] = useState(null);
    const [email, setEmail ] = useState(null);

    const [username, setUsername] = useState(null);
    const [password, setPassword] = useState(null);
    const [password2, setPassword2] = useState(null);

    const handleSignup = () => {
        console.log(firstName,lastName,email,username,password,password2)
        api.post("/api/auth/signup/",{
            "username" : username,
            "password" : password,
            "email" : email,
            "first_name" : firstName,
            "last_name" : lastName
        })
        .then((response) => {
            console.log(response.data)
        })
        .catch((error) => {
            console.log(error)
        })
    }


    



    return (
        <>
            <div>
                <label htmlFor="first_name">First name : </label>
                <input type="text" id='first_name' placeholder='Enter first name' onChange={ e => setFirstName(e.target.value) }/>
            </div>
            <div>
                <label htmlFor="last_name">Last name : </label>
                <input type="text" id='last_name' placeholder='Enter Last name' onChange={ e => setLastName(e.target.value) }/>
            </div>
            <div>
                <label htmlFor="email">Email : </label>
                <input type="email" id='email' placeholder='Enter email' onChange={ e => setEmail(e.target.value) }/>
            </div>
            <div>
                <label htmlFor="username">Username : </label>
                <input type="text" id='username' placeholder='Enter username' onChange={ e => setUsername(e.target.value) }/> 
            </div>
            <div>
                <label htmlFor="password">Password : </label>
                <input type="password" id='password' placeholder='Enter password' onChange={ e => setPassword(e.target.value) }/>
            </div>
            <div>
                <label htmlFor="password1">Confirm password : </label>
                <input type="password" id='password1' placeholder='Enter confirm password' onChange={ e => setPassword2(e.target.value) }/>
            </div>
            <div>
                <button onClick={handleSignup}>Sign up</button>
            </div>
        </>
    )
}

export default Signup