/*
 * Layout.jsx
 * Author: Kajamugesh Raneethran
 * Student Number : 301547575
 * Date: October 3, 2025
 */

import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../src/assets/logo.png'

export default function Layout() {
    return (
    <div>
        <h1>My Portfolio</h1>
            <nav>
                <img style={{height: 50}} src={logo} alt="Logo" />
                <Link to="/">Home</Link> | <Link
to="/about">About</Link> | <Link
to="/services">Services</Link> | <Link
to="/project">Project</Link> | <Link to="/contact">Contact Me</Link>
            </nav>
            <br />
        <hr />
    </div>
    );
}