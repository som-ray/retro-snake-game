import { useEffect, useReducer, useRef } from "react";
import "./css/App.css";

// components
import Controller from "./component/Controller";
import ScoreCard from "./component/ScoreCard";
import GameCanvas from "./component/GameCanvas";

// Hooks
import BgEmojiFiller from "./hooks/BgEmojiFiller";

const INITIAL_STATE = {
  userScore: 0,
  highestScore: 0,
  direction: null, // "LEFT", "RIGHT", "UP", "DOWN"
  snake: [{ x: 0, y: 0 }],
  intervalId: null,
  isGameOver: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "CHANGE_DIRECTION": {
      return { ...state, direction: action.payload };
    }

    case "MOVE_SNAKE": {
      const newSnake = [...state.snake];
      const head = { ...newSnake[0] };

      switch (state.direction) {
        case "LEFT":
          head.x -= 10;
          break;
        case "RIGHT":
          head.x += 10;
          break;
        case "UP":
          head.y -= 10;
          break;
        case "DOWN":
          head.y += 10;
          break;
        default:
          return state; // no direction yet
      }

      newSnake[0] = head;

      return { ...state, snake: newSnake };
    }

    // case "right": {
    //   console.log("right clicked");
    //   return INITIAL_STATE;
    // }
    default:
      throw new Error("Not valid Type :(");
  }
}

function App() {
  const bgRef = useRef(null);
  const [{ userScore, highestScore, intervalId, snake }, dispatch] = useReducer(
    reducer,
    INITIAL_STATE
  );

  useEffect(() => {
    BgEmojiFiller(bgRef.current);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: "MOVE_SNAKE" });
    }, 500);

    return () => clearInterval(id);
  }, []);

  return (
    <>
      <div className="background" ref={bgRef}></div>
      <div className="mask"></div>
      <div className="game">
        <ScoreCard highestScore={highestScore} userScore={userScore} />
        <GameCanvas snake={snake} />
        <Controller dispatch={dispatch} />
      </div>
    </>
  );
}

export default App;
