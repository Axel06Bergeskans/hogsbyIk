import "../hikCard/hikCard.css"
import cardImage from "../../Images/HikBlack.png"

export default function HikCard(){
    return(
        <div className="hikCard">
            <img src={cardImage} />
            <h1>Välkommen till Högsby Idrottsklubb</h1>
        </div>
    )
}