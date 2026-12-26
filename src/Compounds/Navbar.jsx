
import { Link } from "react-router-dom";

function Navbar() {

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">

            <div className="container">

                {/* Hospital Logo */}
                <Link className="navbar-brand fw-bold fs-4" to="/">
                    ✚ CITY CARE
                    <span className="text-warning"> HOSPITAL</span>
                </Link>

                {/* Menu Button */}
               

                {/* Navigation Links */}
                <div className="collapse navbar-collapse"
                     id="hospitalNavbar">

                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-white" 
                                  to="/">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-white"
                                  to="/about">
                                About
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-white"
                                  to="/product">
                                Services
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link fw-semibold text-white"
                                  to="/contact">
                                Contact
                            </Link>
                        </li>
                         <li className="nav-item">
                            <Link className="nav-link fw-semibold text-white"
                                  to="/contact">
                                View Patients
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="btn btn-warning fw-bold px-3"
                                  to="/AddEmployee">
                                Book Appointment
                            </Link>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
