export default function GameCanvas({ snake }) {
  // console.log(snake);
  return (
    <div className="game__canvas">
      {snake.map((part, index) => (
        <div
          key={index}
          className="point"
          style={{ left: part.x, top: part.y, position: "absolute" }}
        />
      ))}

      {/* <div className="point" id="point"></div> */}
      <div className="food" id="food"></div>
    </div>
  );
}
