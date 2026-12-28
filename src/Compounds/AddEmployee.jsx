import { useState } from "react"
import axios from "axios";
import {Link, useNavigate} from "react-router-dom"
import Footer from "./Footer";

function AddEmployee(){
    const navigate = useNavigate();
    const [employee,setemployee]=useState({
        id:"",
        name:"",
        email:"",
        image:"",
        password:""
})
function handleChange(emp){
    setemployee({
        ...employee,
        [emp.target.name]:emp.target.value

    });
}
function handleSubmit(e){
      e.preventDefault();
      axios.post("https://citycarehosipitalbackend.onrender.com/createemp",employee)
      .then((response)=>{
        alert("employee Add Successfully")
        navigate("/Viewpatient")
        setemployee({
              id:"",
               name:"",
               email:"",
               image:"",
               password:""

        });
        })
        .catch((error)=>{
            console.log(error)
            alert("not add the successfully")

        })
}
return(
        <>

        <div className="container mt-3">
            <div className="card mb-5 border border-primary shadow-lg rounded-3 ">
                <h2 className="text-center text-white mb-5 bg-primary py-3 rounded ">  <i className="bi bi-person-plus-fill me-2"></i>Employee Register </h2>
            <form onSubmit={handleSubmit}>
                <div className="ms-5">
                <label className="form-label ">Employee Id</label>
                <input
                 type="text"
                 name="id"
                 placeholder="Enter employee employee id"
                 value={employee.id}
                 onChange={handleChange}
                 className="form-control mb-4"/>
                
                 <label className="form-label">Employee Name</label>
                <input
                 type="text"
                 name="name"
                 placeholder="Enter employee Name"
                 value={employee.name}
                 onChange={handleChange}
                 className="form-control mb-4"/>
                  <label className="form-label">Employee Password</label>
                  <input
                 type="password"
                 name="password"
                 placeholder="Enter employee password"
                 value={employee.password}
                 onChange={handleChange}
                 className="form-control mb-4"/>
                  <label className="form-label">Employee Email</label>
                  <input
                 type="email"
                 name="email"
                 placeholder="Enter employee Email"
                 value={employee.email}
                 onChange={handleChange}
                 className="form-control mb-4"/>
                  <label className="form-label">Employee Image</label>
                  <input
                 type="text"
                 name="image"
                 placeholder="Enter employee profile"
                 value={employee.image}
                 onChange={handleChange}
                 className="form-control mb-4"/>
                  </div>
                 <div className="d-flex justify-content-center gap-3 mt-4">

    <button type="submit" className="btn btn-primary btn-lg px-4 rounded-pill shadow">
        Add Employee
    </button>

    <Link to="/" className="btn btn-outline-secondary btn-lg px-4 rounded-pill shadow-lg">
        <i className="bi bi-arrow-left me-2"></i>
        Back
    </Link>

</div>

            </form>
            
            </div>
            

        </div>
        <Footer/>


        </>
    )
}
export default AddEmployee;