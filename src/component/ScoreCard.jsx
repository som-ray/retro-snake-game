export default function ScoreCard({ highestScore, userScore }) {
  return (
    <div className="game__score">
      <h4>
        Your Score: <strong id="score">{userScore} </strong>
      </h4>
      <h4>
        Highest: <strong id="score">{highestScore} </strong>
      </h4>
    </div>
  );
}
