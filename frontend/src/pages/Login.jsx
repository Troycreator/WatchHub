import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

function Login() {

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const navigate = useNavigate();

    const login = async(e)=>{

        e.preventDefault();

        try{

            const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );
            navigate("/home");

            alert("Logged In!");

            console.log(userCredential.user);

        }catch(error){

            alert(error.message);

        }

    };

    return(

        <div style={{padding:40}}>

            <h1>Login</h1>

            <form onSubmit={login}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <br/><br/>

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <br/><br/>

                <button>Login</button>

            </form>

        </div>

    );

}

export default Login;