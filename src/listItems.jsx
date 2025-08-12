import { useState, useEffect } from "react";

function ListItems() {
    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("")
     
    const addItem = () => {
        if(inputValue.trim()) {
            setItems([...items,inputValue]);
            setInputValue("");
        }
    };

    useEffect(() => {
        console.log("Component ListItems reloaded")
    },[items]);

    return (
        <div>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add..."
            />
            <button onClick={addItem}>Click me</button>
            <ul>
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    )

}

export default ListItems;