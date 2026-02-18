import React, { useState } from 'react';
import './Registration.css'

const Registration = () => {

    const btnSubmitClick= () => {
        alert("Submit button is clicked")
    }
    const btnResetClick = () => {
        alert("Reset button is clicked")
    }

    // true = disabled, false = enabled
    const [status, setStatus] = useState(true)
    const [username, setUsername] = useState("")
    const [password,setpassword] = useState("")
    const [conformpassword, setConformpassword] = useState("")

    const validateForm = (usr, pwd, conf) => {
        const passwordsMatch = pwd !== "" && pwd === conf
        setStatus(!passwordsMatch)
    }
    const matchStatus = password !== "" && conformpassword !== "" ? (password === conformpassword ? 'success' : 'error') : ''
    
    return (
        <div className="registration-container">
            <div className="registration-card">
                <h5 className="reg-title">Create an account</h5>

                <label className="reg-label">Username</label>
                <input
                    className="reg-input"
                    type='text'
                    placeholder='Enter the username'
                    onChange={(e) => {
                        const v = e.target.value
                        setUsername(v);
                        validateForm(v, password, conformpassword);
                    }}
                />

                <label className="reg-label">Password</label>
                <input
                    className="reg-input"
                    type='password'
                    placeholder='Enter your password'
                    onChange={(e) => {
                        const val = e.target.value
                        setpassword(val);
                        validateForm(username, val, conformpassword);
                    }}
                />

                <label className="reg-label">Confirm password</label>
                <input
                    className="reg-input"
                    type='password'
                    placeholder='Confirm your password'
                    onChange={(e) => {
                        const val = e.target.value
                        setConformpassword(val);
                        validateForm(username, password, val);
                    }}
                />

                <label className="reg-label">Email</label>
                <input className="reg-input" type='email' placeholder='Enter the email id' />

                <div className={`reg-feedback ${matchStatus}`}>
                    {password !== "" && conformpassword !== "" && (password === conformpassword ? 'Passwords match' : 'Passwords do not match')}
                </div>

                <div className="reg-actions">
                    <button className="btn-primary" disabled={status} onClick={btnSubmitClick}>Register</button>
                    <button className="btn-ghost" onClick={btnResetClick}>Reset</button>
                </div>
            </div>
        </div>
    )
}

export default Registration