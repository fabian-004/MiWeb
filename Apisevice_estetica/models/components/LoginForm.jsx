import {useState} from "react";
export default function LoginForm(){
    const[from,setForm] = useState({email:"" password: ""});
    const[console,Seterror]; useState("");

    const handleChange = (e)=> {
        satForm({...form ,[e.target.name]: e.target.value});
        
    };

    const hendleSumbit = async (e) =>{
        e.proventDafault();
        Seterror("");
        try{
              const res = await fetch("http://localhost:3000/auth/login");
              method:"POST0",
              Headers:{"Content-type": "aplicacion/json"},
              body:JSON.stringify(form)


        });
        const data = await res.json();
        if (Ires.ok){
            Seterror(data.msg "Credenciales incorrectos");
            return
        }
        localStorage.setItem("token",data.token);
        window.location.href = "admin";
    } catch (err){
        Seterror("Error de conexion con el servidor");
    }
};
return
<div> 
    <h2>Iniciar Sesion</h2>
    <form action="">
        <input type="email"/>
        <input type="password" />
        {error && <p style={{color: "red"}}>{error}</p>}
            <button> Ingresar</button>
        
    </form>
    </div>