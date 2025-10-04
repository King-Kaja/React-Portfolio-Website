/*
 * Home.jsx
 * Author: Kajamugesh Raneethran
 * Student Number : 301547575
 * Date: October 3, 2025
 */

import { Link } from 'react-router-dom';

export default function Home() {
return (<div>
      <h1>Welcome to My Home Page</h1>
      <h2>Mission Statement</h2>
      <p>
        My mission is to apply my education into a professional field.
        <br></br>
        Learn more about me in my <Link to="/about">About Me</Link> page
      </p>
    </div>)
}