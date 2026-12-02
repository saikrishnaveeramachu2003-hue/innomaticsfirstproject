
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";

function Update() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [employee, setemployee] = useState({
        name: "",
        email: "",
        image: ""
    });

    // Get employee details
    useEffect(() => {

        console.log("Employee ID:", id);

        if (!id || id === "undefined") {
            alert("Employee ID is missing");
            return;
        }

        axios.get(`http://localhost:3564/${id}`)
            .then((response) => {
                setemployee(response.data);
            })
            .catch((error) => {
                console.log(error);
                alert("Employee Not Found");
            });

    }, [id]);

    // Handle input changes
    const Handlechange = (e) => {

        setemployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    // Update employee
    const handleupdate = (e) => {

        e.preventDefault();

        axios.put(`http://localhost:3564/${id}`, employee)
            .then((response) => {

                setemployee(response.data);

                alert("Employee Updated Successfully");

                navigate("/");

            })
            .catch((error) => {

                console.log(error);
                alert("Employee Update Failed");

            });

    };

    return (
        <React.Fragment>

            <div className="container mt-5 d-flex justify-content-center align-content-center" >

                <div className="card shadow-sm col-6">

                    <div className="card-header bg-primary text-center text-white p-4 fs-1">
                        Employee Update
                    </div>

                    <div className="card-body ">

                        <form onSubmit={handleupdate}>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter Name"
                                value={employee.name || ""}
                                onChange={Handlechange}
                                className="form-control mb-3"
                                required
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter Email"
                                value={employee.email || ""}
                                onChange={Handlechange}
                                className="form-control mb-3"
                                required
                            />

                            <input
                                type="text"
                                name="image"
                                placeholder="Enter Image URL"
                                value={employee.image || ""}
                                onChange={Handlechange}
                                className="form-control mb-3"
                            />

                            <button type="submit" className="btn btn-primary">
                                Update Employee
                            </button>

                            <Link to="/" className="btn btn-secondary ms-3">
                                Back
                            </Link>

                        </form>

                    </div>

                </div>

            </div>

        </React.Fragment>
    );
}

export default Update;
