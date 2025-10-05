import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Signup = () => {

    // useNavigate hook is used to programmatically navigate between routes
    const navigate = useNavigate();

    // Manage form input state using a single object
    const [registerData, setRegisterData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        username: "",
        password: "",
        password2: ""
    });

    // Update state whenever the user types in any input field
    const handleChange = (e) => {
        setRegisterData({
            ...registerData,                     // Keep previous values
            [e.target.name]: e.target.value      // Update only the field being changed
        });
    };

    // Handle form submission
    const handleSignup = async (e) => {
        e.preventDefault(); // Prevent page reload on form submit
        console.log(registerData); // Debugging - log user input

        try {
            // Send POST request to backend signup endpoint
            const response = await api.post("/api/auth/signup/", registerData);
            console.log("Signup success:", response.data);

            // Notify user and redirect to login page
            alert("Signup successful!");
            navigate("/login");
        } catch (error) {
            // Log and display error if signup fails
            console.error("Signup error:", error.response?.data || error.message);
            alert("Signup failed. Check console for details.");
        }
    };

    // Old commented-out version for individual states (not needed now)
    // Keeping for reference:
    // const [firstName, setFirstName ] = useState(null);
    // const [lastName, setLastName ] = useState(null);
    // const [email, setEmail ] = useState(null);
    // const [username, setUsername] = useState(null);
    // const [password, setPassword] = useState(null);
    // const [password2, setPassword2] = useState(null);

    // const handleSignup = () => {
    //     api.post("/api/auth/signup/", {...})
    // }

    return (
        <div className="container mt-5">
            {/* Page title */}
            <h2 className="text-center mb-4">Sign Up</h2>

            {/* Signup Form */}
            <form 
                onSubmit={handleSignup} 
                className="mx-auto p-4 border rounded shadow"
                style={{ maxWidth: "500px" }}
            >

                {/* First Name Field */}
                <div className="mb-3">
                    <label htmlFor="first_name" className="form-label">First Name</label>
                    <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        className="form-control"
                        placeholder="Enter first name"
                        value={registerData.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Last Name Field */}
                <div className="mb-3">
                    <label htmlFor="last_name" className="form-label">Last Name</label>
                    <input
                        type="text"
                        id="last_name"
                        name="last_name"
                        className="form-control"
                        placeholder="Enter last name"
                        value={registerData.last_name}
                        onChange={handleChange}
                    />
                </div>

                {/* Email Field */}
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter email"
                        value={registerData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Username Field */}
                <div className="mb-3">
                    <label htmlFor="username" className="form-label">Username</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        className="form-control"
                        placeholder="Enter username"
                        value={registerData.username}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Password Field */}
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={registerData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Confirm Password Field */}
                <div className="mb-4">
                    <label htmlFor="password2" className="form-label">Confirm Password</label>
                    <input
                        type="password"
                        id="password2"
                        name="password2"
                        className="form-control"
                        placeholder="Confirm password"
                        value={registerData.password2}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Submit Button */}
                <div className="text-center">
                    <button type="submit" className="btn btn-primary w-100">
                        Sign Up
                    </button>
                </div>
            </form>
        </div>

        // ------------------------------------------
        // Below is the older (manual input) version.
        // Kept commented out for learning/reference.
        // ------------------------------------------
        // <>
        //     <div>
        //         <label htmlFor="first_name">First name : </label>
        //         <input type="text" id='first_name' placeholder='Enter first name' onChange={ e => setFirstName(e.target.value) }/>
        //     </div>
        //     <div>
        //         <label htmlFor="last_name">Last name : </label>
        //         <input type="text" id='last_name' placeholder='Enter Last name' onChange={ e => setLastName(e.target.value) }/>
        //     </div>
        //     <div>
        //         <label htmlFor="email">Email : </label>
        //         <input type="email" id='email' placeholder='Enter email' onChange={ e => setEmail(e.target.value) }/>
        //     </div>
        //     <div>
        //         <label htmlFor="username">Username : </label>
        //         <input type="text" id='username' placeholder='Enter username' onChange={ e => setUsername(e.target.value) }/> 
        //     </div>
        //     <div>
        //         <label htmlFor="password">Password : </label>
        //         <input type="password" id='password' placeholder='Enter password' onChange={ e => setPassword(e.target.value) }/>
        //     </div>
        //     <div>
        //         <label htmlFor="password1">Confirm password : </label>
        //         <input type="password" id='password1' placeholder='Enter confirm password' onChange={ e => setPassword2(e.target.value) }/>
        //     </div>
        //     <div>
        //         <button onClick={handleSignup}>Sign up</button>
        //     </div>
        // </>
    );
};

export default Signup;
