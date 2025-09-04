import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/Theme';
import Shop from './Shop';

export default function Login() {
    const {user,login,logout}=useAuth();
    const{theme,toggleTheme}=useTheme();
    const[name,setName]=useState("");
    const appStyle={
      background : theme ==="light"?"#fff" : "#222",
      color : theme==="light"?"#222" :"#fff",
      minHeight:"100vh",
    }
    if (user) {
        return(
            <div className='container mt-3' style={appStyle} >
            <h2>Hi ,{user}!</h2><br/><br/>
            <button onClick={logout}>logout</button>
            <button onClick={toggleTheme}  style={{margin:6}}>Toggle</button>
            <Shop/>
            </div>
        )
    }
  return  ( 
    <div className='container mt-3' style={appStyle}>
        <input type='text' placeholder='Enter Your Name' value={name} onChange={(e)=>setName(e.target.value)} /> <br/> <br/> 
        <input type='password' placeholder='Enter Your Password'  required />
        <br/><br/>
        <button type='submit' onClick={()=>login(name)}>Login</button>  
        <button onClick={toggleTheme} style={{margin:6}}>Toggle</button>
    </div> 
  )
}