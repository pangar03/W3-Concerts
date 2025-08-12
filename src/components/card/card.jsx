import { useState } from "react"
import './card.css' 

const Card = ({addToCart, concertDetails}) => {
    const [name, setName] = useState(concertDetails.name);
    const [artist, setArtist] = useState(concertDetails.artist);
    
    const handleAddToCart = () => {
        addToCart({ name, artist });
    }

    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{artist}</p>
            {addToCart !== null && <button onClick={handleAddToCart}>Add to Cart</button>}
        </div>
    )
};

export default Card;
