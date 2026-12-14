import HikCard from "../components/hikCard/HikCard"
import cardImage from "../Images/HikBlack.png"

export default function Home() {
    return (
        <HikCard>
            <img src={cardImage} alt="HIK_logotyp"/>
            <h1>Välkommen till Högsby Idrottsklubb</h1>
        </HikCard>
    )
}