import { Link } from "react-router"
import styles from "../navButton/navButton.module.css"

export default function NavButton({ icon , text, to}){
    return(
        <Link to={to} className={styles.navButton}>
           {icon} <p>{text}</p>
        </Link>
    )
}