import {Link} from "react-router-dom";
import Footer from "./Footer";
function Products(){
    return(
        <>
        <div>
        <h2 className="text-center text-white bg-primary mt-3" >This is Service Compound</h2>
        <Link to="/"  className="btn btn-outline-success">
         Back

        </Link>
        <Footer/>
        </div>
        </>
    )
}
export default Products;