import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

import { Link, useNavigate } from "react-router-dom";

function Createemployee(){
       const navigate = useNavigate();

    const[employee,SetEmployee]=useState({
          id:"",
          name:"",
          email:"",
          image:""
});
 const changehandle =(e)=>{
    SetEmployee({
        ...employee,
        [e.target.name]:e.target.value

    });

 }


const handleSubmit = (e) => {
        e.preventDefault();

        
            axios.post("http://localhost:3564/createemp",employee)
        .then((response)=>{
             console.log(response.data);
                  SetEmployee({
                    id: "",
                    name: "",
                    email: "",
                    image: ""
                });
            alert("create employee Succesfully")
             navigate("/");
            
        })
        .catch((error)=>{
            alert(error.message);
        });

};

    return(
        <React.Fragment>

            <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light py-5">

                <div className="card border-0 shadow-lg rounded-4 overflow-hidden"
                    style={{ maxWidth: "600px", width: "100%" }}>

                    {/* Header */}
                    <div className="text-white text-center p-4"
                        style={{
                            background: "linear-gradient(135deg, #0d6efd, #6610f2)"
                        }}>

                        <h2 className="fw-bold mb-2">
                            <i className="bi bi-person-plus-fill me-2"></i>
                            Employee Registry
                        </h2>

                        <p className="mb-0">
                            Add a new employee to your organization
                        </p>

                    </div>

                    {/* Form */}
                    <div className="card-body p-4 p-md-5">

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Employee ID
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-hash"></i>
                                    </span>

                                    <input
                                        type="number"
                                        name="id"
                                        placeholder="Enter employee ID"
                                        className="form-control"
                                        value={employee.id}
                                        onChange={changehandle}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Employee Name
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-person"></i>
                                    </span>

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter employee name"
                                        className="form-control"
                                        value={employee.name}
                                        onChange={changehandle}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Email Address
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-envelope"></i>
                                    </span>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter email address"
                                        className="form-control"
                                        value={employee.email}
                                        onChange={changehandle}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold">
                                    Employee Image URL
                                </label>

                                <div className="input-group">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-image"></i>
                                    </span>

                                    <input
                                        type="text"
                                        name="image"
                                        placeholder="Enter image URL"
                                        className="form-control"
                                        value={employee.image}
                                        onChange={changehandle}
                                    />
                                </div>
                            </div>

                           
                            <div className="d-flex gap-3">

                                <button
                                    type="submit"
                                    className="btn btn-primary flex-fill py-2 fw-semibold">
                                    <i className="bi bi-check-circle me-2"></i>
                                    Save Employee
                                </button>

                                <Link
                                    to="/"
                                    className="btn btn-outline-secondary flex-fill py-2 fw-semibold">
                                    <i className="bi bi-arrow-left me-2"></i>
                                    Back
                                </Link>

                            </div>

                        </form>

                    </div>

                    <div className="bg-light text-center py-3">
                        <small className="text-muted">
                            Employee Management System
                        </small>
                    </div>

                </div>

            </div>
    </React.Fragment>

    );

}
export default Createemployee;