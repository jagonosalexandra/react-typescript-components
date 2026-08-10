import "./App.css";
import Button from "./components/Button";

function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div>
      <h1>Welcome to My App</h1>
      <Button label="Click me" onClick={handleClick} />
      <Button
        label="This is a disabled button"
        onClick={handleClick}
        disabled
      />
    </div>
  );
}

export default App;
