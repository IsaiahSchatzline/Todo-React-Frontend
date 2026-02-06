import { useState } from "react";

const AddTodo = ({addTodo}) => {

    const [input, setInput] = useState('')
    const handleAdd = () => {
        addTodo(input);
        setInput('');
    }

    return (
        <div className="add-todo-container">
            <input onChange={(e) => setInput(e.target.value)} type="text" placeholder="Add a new todo"/>
            <button onClick={handleAdd} >Add Todo</button>
        </div>
    )
}

export default AddTodo;