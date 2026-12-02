// useState is a React Hook that lets a component remember values between renders
import { useState } from "react";

// TodoItem is a child component that displays a single todo
import TodoItem from "./components/TodoItem";

// Sample data to start the app with (renamed on import to avoid clashing with our state name "todos")
import { todos as sampleTodos } from "./sampleTodos";

export default function App() {

  // STATE 1: stores whatever the user is currently typing in the input box
  // currentTodo = the value, setCurrentTodo = the function to update it
  const [currentTodo, setCurrentTodo] = useState("");

  // STATE 2: stores the full list of todos (starts with the sample data)
  // Whenever this changes, React re-renders and the list on screen updates
  const [todos, setTodos] = useState(sampleTodos);

  // Called every time the user types in the input box
  // It saves the typed text into the currentTodo state
  function handleInput(text) {
    setCurrentTodo(text);
  }

  // Called when the "Add todo" button is clicked
  function handleAddTodo() {
    // Step 1: build a new todo object
    // Date.now() gives the current time in milliseconds, so every todo gets a unique id
    const newTodo = { id: Date.now(), title: currentTodo, description: "" };

    // Step 2: create a NEW array with all old todos + the new one
    // [...todos] is the spread operator: it copies the existing items
    // We never modify state directly; we always give React a new array
    setTodos([...todos, newTodo]);

    // Step 3: clear the input box
    // This works because the input is "controlled" (its value comes from state)
    setCurrentTodo("");
  }

  // Called by a TodoItem when its remove button is clicked
  // The id tells us WHICH todo to delete
  function handleRemove(id) {
    // filter() returns a new array containing only the todos that pass the test
    // Here we KEEP every todo whose id is different from the one being removed
    setTodos(todos.filter((t) => t.id != id));
  }

  return (
    <>
      <h1>My Todo</h1>

      {/* Controlled input: its value always comes from the currentTodo state.
          onInput fires on every keystroke and updates that state. */}
      <input
        type="text"
        name="todo"
        id="todo"
        value={currentTodo}
        placeholder="Add your todos here"
        onInput={(e) => handleInput(e.target.value)}
      />

      {/* Clicking the button runs handleAddTodo */}
      <button onClick={handleAddTodo}>Add todo</button>

      {/* map() loops over the todos array and returns one <TodoItem /> for each.
          key helps React track which item is which when the list changes (must be unique).
          title, desc and id are "props": data passed from parent (App) to child (TodoItem).
          handleRemove is passed as a prop too, so the child can ask the parent to delete it. */}
      {todos.map((t) => (
        <TodoItem
          key={t.id}
          title={t.title}
          desc={t.description}
          handleRemove={handleRemove}
          id={t.id}
        />
      ))}
    </>
  );
}