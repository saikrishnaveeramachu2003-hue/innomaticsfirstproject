
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Addstudents from "./assets/Compounds/AddStudents";
import Createemployee from "./assets/Compounds/Createemployee";
import Update from "./assets/Compounds/Update";



function Home() {
  return (
    <div>
    <h1 className="text-center text-primary">
      Welcome to Home Page
    </h1>
    <Addstudents />
    
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Createemployee"  element ={<Createemployee/>}/>
        <Route path="/Update/:id" element={<Update />} />
        
        
       </Routes>
    </BrowserRouter>
  );
}

export default App;
