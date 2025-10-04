const services = ["general programming", "web development", "mobile apps"];

export default function Services() {
    return (
        <div>
            <h1>My Services</h1>
                        
            <ul>
                {services.map((service) => <li>{ service }</li>)}  
            </ul>  
        </div>
    );
}