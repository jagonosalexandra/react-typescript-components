import { useState } from "react";
import "./App.css";
import Badge from "./components/Badge";
import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";
import Modal from "./components/Modal";

function App() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  return (
    <div>
      <h1>Welcome to My App</h1>
      <Button label="Click me" onClick={handleClick} />
      <Button
        label="This is a disabled button"
        onClick={handleClick}
        disabled
      />

      <div className="cards-container">
        <Card title="This is Card 1">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
            interdum elit sit amet magna euismod, eget convallis dolor porta.
            Phasellus vehicula leo quam, non molestie ante tincidunt vel. Donec
            sagittis.
          </p>
        </Card>

        <Card title="This is Card 2">
          <ul>
            <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
            <li>Nunc efficitur ante non nisl eleifend laoreet.</li>
            <li>
              Integer faucibus nulla eget massa ultrices, id efficitur neque
              vehicula.
            </li>
          </ul>
        </Card>
      </div>

      <div className="badge-container">
        <Badge text="Badge" />
        <Badge text="Success" variant="success" />
        <Badge text="Warning" variant="warning" />
        <Badge text="Error" variant="error" />
      </div>

      <div className="form-container">
        <Input
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="Enter email"
        />

        <Input
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="Enter password"
        />
      </div>

      <button className="modal-open-btn" onClick={() => setIsModalOpen(true)}>
        Open Modal
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <p>This is a modal</p>
      </Modal>
    </div>
  );
}

export default App;
