import Footer from "./Footer";
import { Link } from "react-router-dom";

function Contact(){
    return(
        <>
        <div>
        <h2>This is Contact Compound</h2>
        <Link to="/" className="btn btn-danger">
           Back
        </Link>
       
        <Footer/>
         </div>
        
        </>
    )
}
export default Contact;