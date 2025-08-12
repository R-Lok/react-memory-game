import { useEffect } from 'react'
import { useState } from 'react'

export default function Card({ shuffleCards, score, setScore, highScore, setHighScore, card }) {
    const [imgUrl, setImgUrl] = useState('')

    const handleClick = () => {
        // Logic to handle card click
        // For example, increment score or check if the card was already clicked
        if (card.clicked) {
            setScore(0)
            card.clicked = false
        } else {
            setScore(prevScore => prevScore + 1)

            if (score + 1 > highScore) {
                setHighScore(score + 1)
            }

            card.clicked = true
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