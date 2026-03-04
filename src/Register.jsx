import { useState } from "react";
import "./Register.css";

function Register() {

const [formData,setFormData]=useState({
name:"",
email:"",
phone:"",
password:"",
confirmPassword:""
});

const [message,setMessage]=useState("");
const [loading,setLoading]=useState(false);

const handleChange=(e)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
});
};

const handleSubmit=async(e)=>{
e.preventDefault();

setLoading(true);

const response=await fetch("https://mail-api-wheat.vercel.app/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(formData)
});

const data=await response.json();

setLoading(false);
setMessage(data.message);

setFormData({
name:"",
email:"",
phone:"",
password:"",
confirmPassword:""
});

};

return(

<div className="page">

<div className="card">

<h2>Create Account</h2>
<p className="subtitle">Join our platform in seconds</p>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Full Name"
value={formData.name}
onChange={handleChange}
required
/>

<input
type="email"
name="email"
placeholder="Email Address"
value={formData.email}
onChange={handleChange}
required
/>

<input
type="tel"
name="phone"
placeholder="Phone Number"
value={formData.phone}
onChange={handleChange}
required
/>

<input
type="password"
name="password"
placeholder="Password"
value={formData.password}
onChange={handleChange}
required
/>

<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
value={formData.confirmPassword}
onChange={handleChange}
required
/>

<button type="submit">
{loading ? "Creating Account..." : "Create Account"}
</button>

</form>

{message && <p className="success">{message}</p>}

</div>

</div>

);

}

export default Register;