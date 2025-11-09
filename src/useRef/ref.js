import {react,useRef} from "react";
import "./ref.css";

export default function Ref(){

     const username = useRef(null);
     const password = useRef(null);
     
     function handleLoginForm(e){
             e.preventDefault();
            console.log("--form submit--", username.current.value);
            console.log("--form submit--", password.current.value);
    }

     return(<div className="form-container">
    
   <form className="modern-form" onSubmit={handleLoginForm}>
     <input type="text" name="username"  ref={username}/>
     <input type="text" name="password" ref={password}/>
     <input type="submit" value="Submit"/>
   </form>


     </div>)
}