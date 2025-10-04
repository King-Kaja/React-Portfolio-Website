/*
 * Contact.jsx
 * Author: Kajamugesh Raneethran
 * Student Number : 301547575
 * Date: October 3, 2025
 */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Contact() {
    const [message, setMessage] = useState("");// saves message in text box
    const navigate = useNavigate();

    const handleSubmit = (e) => { // redirectts user back to home page
        navigate("/");
    };


    return (
        <div>
            <h1>Contact Me</h1>
            <hr></hr>
            <p>Kajamugesh Raneethran | Kajamugesh@hotmail.com | (647)-669-3643</p>
            <hr></hr>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>


        </div>
    );
}