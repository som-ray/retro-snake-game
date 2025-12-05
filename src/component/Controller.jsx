import {
  ArrowLeftCircleFill,
  ArrowUpCircleFill,
  ArrowRightCircleFill,
  ArrowDownCircleFill,
} from "react-bootstrap-icons";

const CONTROLS = [
  { id: "LEFT", label: "Left", Icon: ArrowLeftCircleFill },
  { id: "UP", label: "Up", Icon: ArrowUpCircleFill },
  { id: "RIGHT", label: "Right", Icon: ArrowRightCircleFill },
  { id: "DOWN", label: "Down", Icon: ArrowDownCircleFill },
];

export default function Controller({ dispatch }) {
  return (
    <div className="game__controls">
      {CONTROLS.map(({ id, label, Icon }) => (
        <Button key={id} id={id} dispatch={dispatch}>
          {label} <Icon />
        </Button>
      ))}
    </div>
  );
}

function Button({ id, dispatch, children }) {
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: "CHANGE_DIRECTION", payload: id })}
      id={id}
    >
      {children}
    </button>
  );
}
