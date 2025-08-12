import { useEffect } from 'react'
import { useState } from 'react'

export default function Card({ shuffleCards, score, setScore, highScore, setHighScore, card, resetGame, setCardClicked }) {
    const [imgUrl, setImgUrl] = useState('')

    const handleClick = () => {
        // Logic to handle card click
        // For example, increment score or check if the card was already clicked
        if (card.clicked) {
            resetGame()
            return
        }

        const newScore = score + 1
        setScore(newScore)
        setHighScore(Math.max(newScore, highScore))
        setCardClicked(card.id)

        if (newScore === 9) {
            alert('You win!')
            resetGame()
            return
        }
        shuffleCards()
    }

    useEffect(() => {
        const response = fetch(`https://pokeapi.co/api/v2/pokemon/${card.name}`)
        response.then(res => res.json()).then(data => setImgUrl(data.sprites.other['official-artwork'].front_default))

    }, [card.name])

    return (
        <div onClick={handleClick} className='w-1/3 inline-block'>
            <img src={imgUrl} alt={`Pokemon ${card.id}`} />
        </div>
    )

}