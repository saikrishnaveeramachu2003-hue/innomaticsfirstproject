import { Link } from "react-router-dom";
import Footer from "./Footer";
function About(){
    return(
        <>
        <div>
        <h2>This is About Compound</h2>
        <Link to="/" className="btn btn-outline-danger me-4"
        >
        Back
        
        </Link>
        <Footer/>
        </div>
          
        </>
    )
}
export default About;