import resume from "./assets/resume.pdf"
import headshot from "./assets/headshot.jpg"

export default function About() {
    return (
        <div>
            <h1>Kajamugesh Raneethran</h1>
            <img style={{}} src={headshot} alt="Logo" />
            <p>I am Computer Science graduate with a passion for coding and making the most out of life. 
                I am currently learning about AI to take my skills to the next level.
                Here is a link to my Resume.
            </p>
            <br></br>
            <a href={resume}>Resume</a>
        </div>
        
    );
}