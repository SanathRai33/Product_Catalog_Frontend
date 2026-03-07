import './App.css'
import React from 'react'
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Nopage from './components/Nopage'
import User from './components/User'
import FormComponent from './components/Form';
import { UserProvider } from './components/Usercontext';
import Userdetails from './components/Userdetails';
import Admin from './components/Admin';
import { Protection } from './components/Protection';
import Login from './components/Login';
import { AuthProvider } from './components/Authcontext';
import Home from './components/Home';
import AboutUs from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="App">
       <AuthProvider>
      <UserProvider>
      <Navbar />
      <Routes>
        <Route index element={<Home/>} />
        <Route path="/" element={<Home />} />
        <Route path="Home" element={<Home />} />
        <Route path="User" element={<User />} />
        <Route path="Login" element={<Login />} />
        <Route path="About" element={<AboutUs />} />
        <Route path="Contact" element={<Contact />}/>
        <Route path="Admin" element={<Protection><Admin /></Protection>} >
        <Route path="Form" element={<FormComponent />} />
        </Route>
        <Route path="Userdetails" element={<Userdetails/>}/>
        <Route path="*" element={<Nopage />} />
      </Routes>
      </UserProvider>
      </AuthProvider>
    </div>
    
  );
}

export default App;
