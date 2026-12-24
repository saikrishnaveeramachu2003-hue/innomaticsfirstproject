
import { Routes, Route, Link } from "react-router-dom";

import Home from "./Compounds/Home.jsx";
import About from "./Compounds/About.jsx";
import Contact from "./Compounds/Contact.jsx";
import Products from "./Compounds/Products.jsx";
import Navbar from "./Compounds/Navbar.jsx";
import AddEmployee from "./Compounds/AddEmployee.jsx";

import "./App.css";
import ViewProducts from "./Compounds/ViewProducts.jsx";

function App() {

    return (
        <>
           
            <nav className="navbar navbar-expand-lg bg-primary text-white  fw-bold shadow ">
              <div className="container  ">
                <Link to="/" className="navbar-brand fs-4 text-white">
                 ✚ CITY CARE
                 <span className="text-warning ms-3">HOSPITAL</span>
                </Link>
                <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 ">
                  <li className="nav-item">

                <Link to="/" className="nav-link text-white">Home</Link>
                </li>
                  <li className="nav-item">
                <Link to="/about" className="nav-link text-white">About</Link>
              </li>
                <li className="nav-item">
                <Link to="/contact" className="nav-link text-white">Contact</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/product">Service
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/Viewpatient" className="btn btn-danger fw-bold">View Patients
                  </Link>
                  </li>
                <li className="nav-item">
                  <Link to="/AddEmployee" className="btn btn-warning fw-bold">Book Appoinment
                  </Link>
                  </li>
                </ul>
                </div>

            </nav>
            

          

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/product" element={<Products />} />

                <Route path="/AddEmployee" element={<AddEmployee />} />

                <Route path="/Viewpatient" element={<ViewProducts/>}/>

            </Routes>

        </>
    );
}

export default App;
