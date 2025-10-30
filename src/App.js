import "./App.css";
import { useState } from "react";

const satisfactionLevels = [
  { label: "Dissatisfied (0%)", value: 0 },
  { label: "It was okay (5%)", value: 5 },
  { label: "It was good (10%)", value: 10 },
  { label: "Absolutely fantastic (20%)", value: 20 },
];

export default function App() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(0);
  const [friendTip, setFriendTip] = useState(0);
  const [satLevel, setSatLevel] = useState(0);

  return (
    <div className="App">
      <Row>
        <span>How much was the bill?</span>
        <span>
          <input
            type="number"
            value={bill}
            onChange={(e) => {
              setBill(e.target.value);
              console.log(e.target.value);
            }}
          />
        </span>
      </Row>
      <Row>
        <span>How did you like the service?</span>
        <span>
          <Dropdown
            options={satisfactionLevels}
            sLevel={satLevel}
            onChange={(value) => {
              console.log("value :" + Number(value));
              value === 0 ? setTip(0) : setTip(bill * (value / 100));
              console.log("tip :" + Number(tip));
              console.log("bill :" + Number(bill));
            }}
          />
        </span>
      </Row>
      <Row>
        <span>How did your friend like the service?</span>
        <span>
          <Dropdown
            options={satisfactionLevels}
            sLevel={satLevel}
            onChange={(value) => {
              value === 0
                ? setFriendTip(0)
                : setFriendTip(bill * (value / 100));
              console.log(friendTip);
            }}
          />
        </span>
      </Row>
      <SummaryRow>
        {bill !== ""
          ? `You pay $${Number(bill)} ($${Number(bill)} + $${Number(
              tip + friendTip
            )} tip) = $${Number(bill) + Number(tip + friendTip)}`
          : null}
      </SummaryRow>
      <Button
        onClick={() => {
          setBill("");
          setTip(0);
          setFriendTip(0);
          setSatLevel(0);
        }}
      >
        Reset
      </Button>
    </div>
  );
}

function Row({ children }) {
  return <div className="row">{children}</div>;
}

function Button({ children, onClick }) {
  function handleReset() {
    onClick();
  }
  return <button onClick={handleReset}>{children}</button>;
}

function Dropdown({ options, sLevel, onChange }) {
  const handleChange = (value) => {
    console.log(value);
    onChange(value);
  };
  return (
    <select
      className="dropdown"
      onChange={(e) => {
        e.preventDefault();
        handleChange(e.target.value);
      }}
    >
      {sLevel}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function SummaryRow({ children }) {
  return (
    <div className="summary-row">
      <br />
      <br />
      <span>
        <strong>{children}</strong>
      </span>
    </div>
  );
}
