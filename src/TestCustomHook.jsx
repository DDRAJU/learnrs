import useToggle from "./CustomHookRS";

function TestCustomHook() {
  const [isOn, toggle] = useToggle(false);

  return (
    <div>
      <p>Current state: {isOn ? 'ON' : 'OFF'}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  );
}

export default TestCustomHook;