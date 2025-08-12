import { useState } from 'react'
import GameContainer from './components/GameContainer'
import './App.css'

function App() {
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [cards, setCards] = useState([
    {
      id: 1,
      name: 'Ditto',
      clicked: false
    },
    {
      id: 2,
      name: 'Snorlax',
      clicked: false
    },
    {
      id: 3,
      name: 'Eevee',
      clicked: false
    },
    {
      id: 4,
      name: 'Meowth',
      clicked: false
    },
    {
      id: 5,
      name: 'Jigglypuff',
      clicked: false
    },
    {
      id: 6,
      name: 'Squirtle',
      clicked: false
    },
    {
      id: 7,
      name: 'Charmander',
      clicked: false
    },
    {
      id: 8,
      name: 'Bulbasaur',
      clicked: false
    },
    {
      id: 9,
      name: 'Pikachu',
      clicked: false
    },
  ])

  function shuffleCards() {

    setCards(prevCards => {
      const shuffled = [...prevCards]
      for (let i = shuffled.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1))
        let temp = shuffled[i]
        shuffled[i] = shuffled[j]
        shuffled[j] = temp
      }
      return shuffled
    })
  }

  function resetGame() {
    setCards(cards.map(card => ({ ...card, clicked: false })))
    shuffleCards()
    setScore(0)
  }

  function setCardClicked(id) {
    setCards(prevCards =>
      prevCards.map(card =>
        card.id === id ? { ...card, clicked: true } : card
      )
    )
  }


  return (
    <>
      <div>
        <h1>Pokemon Memory Game</h1>
        <p>Click on the images you have not clicked on yet!</p>
        <p>Score: {score} | High Score: {highScore}</p>
      </div>
      <GameContainer
        cards={cards}
        shuffleCards={shuffleCards}
        score={score}
        setScore={setScore}
        highScore={highScore}
        setHighScore={setHighScore}
        resetGame={resetGame}
        setCardClicked={setCardClicked}>
      </GameContainer>
    </>
  )
}

export default App
