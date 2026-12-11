import React, {useState} from "react";



export default function About() {

  const [fullName, setFullName] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
  });

  const inputEvent = (event) => {
    const {name, value} = event.target;

    setFullName((preValue) => {
      return{
        ...preValue,
        [name] : value
      }
    });
  };

  const handleClick = (event) => {
    event.preventDefault();
    alert("Form Submit");
  }
  
    return(
      <>
      <div>
        <form onSubmit={handleClick}>
          <h1>Hello {fullName.fname} {fullName.lname} </h1>

          <input type="text" 
          placeholder="Enter Your First Name" 
          name="fname" 
          onChange={inputEvent} value={fullName.fname} />
          <input type="text" 
          placeholder="Enter Your Last Name" 
          name="lname" 
          onChange={inputEvent} value={fullName.lname} />
          <input type="text" 
          placeholder="Enter Your Email" 
          name="email" 
          onChange={inputEvent} value={fullName.email} />
          <input type="text" 
          placeholder="Enter Your Phone" 
          name="phone" 
          onChange={inputEvent} value={fullName.phone} />
        </form>
      </div>
      </>
    );
}