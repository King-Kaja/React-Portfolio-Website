/*
 * Project.jsx
 * Author: Kajamugesh Raneethran
 * Student Number : 301547575
 * Date: October 3, 2025
 */

import alien from './assets/Project images/alien.png'
import discord from './assets/Project images/discord.jpg'
import website from './assets/Project images/website.png'

export default function Project() {
    return (
        <div>
            <h1>My Projects</h1>
            
            <h2>Project 1: Portfolio Website</h2>
            <img style = {{height: 500}} src={website} alt="website" />
            <p>Sole developer | A website to showcase my skills made with React</p>
            
            <h2>Project 2: Discord Bot</h2>
            <img style = {{height: 500}} src={discord} alt="discord" />
            <p> Sole developer | A discord bot to manage group finances</p>

            <h2>Project 3: Alien Invader game</h2>
            <img style = {{height: 500}} src={alien} alt="alien" />
            <p>Sole developer | A small game based on Alien Invaders built using Python</p>
        </div>
    );
}