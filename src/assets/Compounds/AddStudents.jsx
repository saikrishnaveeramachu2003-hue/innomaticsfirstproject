
import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Addstudents() {

    const [emplopyees, setEmployee] = useState([]);

    // Pagination states
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(4);
    const [totalPages, setTotalPages] = useState(0);

    // Sorting states
    const [BY, setBY] = useState("name");
    const [direction, setDirection] = useState("asc");

    // Fetch employees whenever pagination or sorting changes
    useEffect(() => {

        axios.get("http://localhost:3564/allrecords", {
            params: {
                page: page,
                size: size,
                BY: BY,
                direction: direction
            }
        })
        .then((response) => {

            setEmployee(response.data.content);
            setTotalPages(response.data.totalPages);

        })
        .catch((error) => {
            console.log(error);
            alert("Data not found");
        });

    }, [page, size, BY, direction]);


    // Delete employee
    const deleteemployee = (id) => {

        if (window.confirm("Are you sure you want to delete this employee?")) {

            axios.delete(`http://localhost:3564/${id}`)

            .then(() => {

                alert("Employee Deleted Successfully");

                // Refresh current page
                if (emplopyees.length === 1 && page > 0) {
                    setPage(page - 1);
                } else {
                    axios.get("http://localhost:3564/allrecords", {
                        params: {
                            page,
                            size,
                            BY,
                            direction
                        }
                    }).then((response) => {
                        setEmployee(response.data.content);
                        setTotalPages(response.data.totalPages);
                    });
                }

            })
            .catch((error) => {
                console.log(error);
                alert("Employee Not Found");
            });
        }
    };


    return (

        <React.Fragment>

            <div className="container mt-5">

                <div className="d-flex justify-content-between mb-4">

                    <Link
                        to="/Createemployee"
                        className="btn btn-outline-danger"
                    >
                        Add Employee
                    </Link>

                    {/* Sorting */}
                    <div className="d-flex gap-2">

                        <select
                            className="form-select"
                            value={BY}
                            onChange={(e) => {
                                setBY(e.target.value);
                                setPage(0);
                            }}
                        >
                            <option value="name">Name</option>
                            <option value="email">Email</option>
                            <option value="id">ID</option>
                        </select>

                        <select
                            className="form-select"
                            value={direction}
                            onChange={(e) => {
                                setDirection(e.target.value);
                                setPage(0);
                            }}
                        >
                            <option value="asc">Ascending</option>
                            <option value="desc">Descending</option>
                        </select>

                    </div>

                </div>


                <h2 className="text-center text-primary fw-bold mb-4">
                    Employee Details
                </h2>


                <div className="row g-4">

                    {emplopyees.map((emp) => (

                        <div className="col-md-4 col-lg-3" key={emp.id}>

                            <div className="card shadow-lg border-0 rounded-4 h-100">

                                <div className="text-center p-3 bg-primary rounded-top-4">

                                    <img
                                        src={emp.image}
                                        alt="Employee"
                                        className="rounded-circle border border-3 border-white"
                                        width="120"
                                        height="120"
                                        style={{ objectFit: "cover" }}
                                    />

                                </div>

                                <div className="card-body text-center">

                                    <h5 className="card-title fw-bold">
                                        {emp.name}
                                    </h5>

                                    <p className="text-muted mb-2">
                                        Employee ID: {emp.id}
                                    </p>

                                    <p className="text-secondary">
                                        {emp.email}
                                    </p>

                                    <span className="badge bg-success">
                                        Active Employee
                                    </span>

                                    <div className="mt-3">

                                        <Link
                                            to={`/Update/${emp.id}`}
                                            className="btn btn-warning rounded-pill px-3 py-1 text-white"
                                        >
                                            Update
                                        </Link>

                                        <button
                                            onClick={() => deleteemployee(emp.id)}
                                            className="btn btn-danger rounded-pill ms-2"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>


                {/* Pagination */}

                <div className="d-flex justify-content-center align-items-center gap-3 mt-5 mb-5">

                    <button
                        className="btn btn-primary"
                        disabled={page === 0}
                        onClick={() => setPage(page - 1)}
                    >
                        Previous
                    </button>

                    <span className="fw-bold">
                        Page {page + 1} of {totalPages}
                    </span>

                    <button
                        className="btn btn-primary"
                        disabled={page >= totalPages - 1}
                        onClick={() => setPage(page + 1)}
                    >
                        Next
                    </button>

                </div>

            </div>

        </React.Fragment>

    );
}

export default Addstudents;
