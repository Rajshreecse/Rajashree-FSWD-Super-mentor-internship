import React, { useState } from "react";
import "./App.css";

function App() {

const [formData, setFormData] = useState({
name: "",
email: "",
password: "",
confirmPassword: ""
});

const [message, setMessage] = useState("");

function handleChange(e){
setFormData({
...formData,
[e.target.name]: e.target.value
});
}

function validateForm(e){
e.preventDefault();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(formData.name === ""){
setMessage("Name is required");
return;
}

if(!emailPattern.test(formData.email)){
setMessage("Enter valid email");
return;
}

if(formData.password.length < 8){
setMessage("Password must be at least 8 characters");
return;
}

if(!/[A-Z]/.test(formData.password)){
setMessage("Password must contain one uppercase letter");
return;
}

if(!/[0-9]/.test(formData.password)){
setMessage("Password must contain one number");
return;
}

if(formData.password !== formData.confirmPassword){
setMessage("Passwords do not match");
return;
}

setMessage("Signup Successful ✅");
}

return (
<div className="container">

<h2>Smart Signup Form</h2>

<form onSubmit={validateForm}>

<input
type="text"
name="name"
placeholder="Enter Name"
value={formData.name}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Enter Email"
value={formData.email}
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Enter Password"
value={formData.password}
onChange={handleChange}
/>

<input
type="password"
name="confirmPassword"
placeholder="Confirm Password"
value={formData.confirmPassword}
onChange={handleChange}
/>

<button type="submit">Signup</button>

</form>

<p className="message">{message}</p>

</div>
);
}

export default App;