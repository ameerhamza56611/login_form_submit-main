import "./Legacy.css";
import React, {useState} from "react";
import ToDoLists from "./ToDoLists";



export default function TodoListApp() {

    const [inputList, setInputList] = useState();
    const [items, setItems] = useState([]); 


    const itemEvent = (event) => {
        setInputList(event.target.value);
    }

    const handleClick = () => {
        setItems((oldItems) => {
            return [...oldItems,  inputList];
        } );
        setInputList('');

    };

    const deleteItems = (id) => {
        console.log("deleted");
        setItems((oldItems) => {
            return oldItems.filter((arrElm, index) =>{
                return index !== id;
            } )
        })
    }

return(
    <>
    <div className="main_div" >
        <div className="centre_div">
            <br />
            <h1>ToDo List</h1>
            <input type="text" placeholder="Add a Items" onChange={itemEvent} value={inputList} />
            <button onClick={handleClick} >+</button>

            {/* <ol>
                {items.map( (itemval, index) => {
                    return  <ToDoLists key="index"
                     text={itemval} 
                     id="index" 
                     onSelect = {deleteItems}
                     />

                } )}
                
            </ol> */}

            <ol>
  {items.map((itemval, index) => {
    return (
      <ToDoLists
  key={index}
  text={itemval}
  id={index}
  onSelect={deleteItems}
/>
    );
  })}
</ol>


        </div>
    </div>
    </>
);


}