// Props are destructured right in the parameters:
// id, title, desc → data from the parent (App)
// handleRemove → a function from the parent that deletes a todo
export default function TodoItem({ id, title, desc, handleRemove }) {
  return (
    <div>
      {/* Show the todo's title and description */}
      <h2>{title}</h2>
      <p>{desc}</p>

      {/* The arrow function () => ... waits until the button is CLICKED,
          then calls handleRemove with this todo's id.
          Writing onClick={handleRemove(id)} would run it immediately on render. */}
      <button onClick={() => handleRemove(id)}>Remove Todo</button>
    </div>
  );
}