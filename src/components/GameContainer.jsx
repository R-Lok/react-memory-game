import Card from "./Card.jsx";

export default function GameContainer({ cards, shuffleCards, score, setScore, highScore, setHighScore }) {
    return (
        <div className="game-container">
            {cards.map(card =>
            (<Card key={card.id} shuffleCards={shuffleCards} score={score} setScore={setScore} highScore={highScore} setHighScore={setHighScore} card={card}>
            </Card>))}
        </div>
    )
}