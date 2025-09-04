import './App.css'
import Navbar from './Navbar.jsx'
import { Routes, Route } from "react-router";

import About from './About.jsx';
import Contact from './Contact.jsx';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';

function App() {
  

  return (
    <>
      <Routes>
             <Route path='/' element={
      <>
      <Login/>
      </>
      }
      
      
      
      
      />

        <Route
          path="/dashboard"
        element={
<>
<Dashboard/>

</>
        }
        />
        
           
        <Route
        path='/about' element={
          <>
          <Navbar/>
          <About/>
         
          
          
          </>
        }
        />

      
        <Route
        path='/contact' element={
          <>
          <Navbar/>
          <Contact/>
          </>
        }
        
        />
 

        
      </Routes>

      
    </>

  
    
    
    
  );
}

export default App;
