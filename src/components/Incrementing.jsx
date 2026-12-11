import "./Legacy.css";
import React, { useState } from "react";


const Incrementing = () => {
    const [num, setnum] = useState(0);

    const handleIncre = () => {
        setnum(num +1)
    };

    const handleDecre = () => {
        if(num > 0){
        setnum(num -1);
        }else{
            alert("Sorry Zero Limit Reached");
            setnum(0);
        }
    }

return(
    <>
    <div className="main_div">
        <div className="centre_div">
            <h1> {num} </h1>
            <div className="btn_div">
                <button onClick={handleIncre}>Increm</button>
                <button onClick={handleDecre} >Decrem</button>
            </div>
        </div>
    </div>
    </>
);
};

export default Incrementing;