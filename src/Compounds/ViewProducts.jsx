import { useEffect, useState } from "react"
import axios from "axios";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";


function ViewProducts() {
    const navigate=useNavigate();

 const[products,setproducts]=useState([]);
 useEffect(()=>{
    axios.get("https://citycarehosipitalbackend.onrender.com/allrecords")
    .then((response)=>{
         console.log(response.data);
        setproducts(response.data.content)
    })
    .catch((error)=>{
        console.error("Error fetching products:", error);
        alert("Error fetching products. Please try again later.");
    })
       

 },[])
 const deletepaitent = async (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
        try {
            await axios.delete(
                `https://citycarehosipitalbackend.onrender.com/${id}`
            );

            alert("Patient deleted successfully");
            navigate("/Viewpatient")

            // Refresh patient records

        } catch (error) {
            console.log(error);
            alert("Delete failed");
        }
    }
};



return(
    <>
        <div className="container">
                    <h1 className="text-center text-primary fw-bold ">
        Employee Management System
    </h1>
            <table className="table table-bordered  table-striped table-hover mt-5">
           
                <thead className="table table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>Image</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product)=>(
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.email}</td>
                            <td>{product.password}</td>
                            <td>
                                
                                
                               <img src= {product.image}
                                width="80"
                                height="80"
                                alt={product.name}
                                className="rounded-circle"
                                 style={{ objectFit: "cover" }}
                                
                                />
                                </td>
                                <td>
                                    <i class="bi bi-pencil-square text-warning fs-4"></i>

                                    <span onClick={()=> deletepaitent(product.id)}
                                      style={{cursor:"pointer"}}>
                                        <i class="bi bi-trash3 text-danger fs-4 ms-2"></i></span>
                                    
                                </td>
                        </tr>))}
                </tbody>

            </table>
           





        </div>
        <div className="mt-3">
         <Footer/>

</div>
        </>
    )
}
export default ViewProducts;