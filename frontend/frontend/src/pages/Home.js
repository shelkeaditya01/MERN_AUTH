import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { handleSuccess } from "../utils";
import { ToastContainer } from "react-toastify";

const Home=()=>{
    
    const[loggedInUsers,setLoggedInUsers]=useState('');
    
    const navigate=useNavigate();
    
    useEffect(()=>{
        setLoggedInUsers(localStorage.getItem('loggedInUser'))
    },[])

    const isLoggedIn=()=>{
        if(localStorage.getItem('token')){
            return true;
        }
        else{
            return false;
        }
    }

    const handleLogout=(e)=>{
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('token');
        handleSuccess('User Loggedout');
        setTimeout(()=>{
            navigate('/login');
        },1000)
    }
    
    return (
            <div>
                {isLoggedIn() ? (
                <div>
                    Welcome {loggedInUsers}
                    <div>
                    <button onClick={handleLogout}>Logout</button>
                    </div>
                </div>):
                (<div>
                    Login to view the content
                </div>)}
            <ToastContainer></ToastContainer>
        </div>
    )
}

export default Home;