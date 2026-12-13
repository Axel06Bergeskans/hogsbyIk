import styles from "../navButton/navButton.module.css"

export default function NavButton({text}){
    return(
        <button className={styles.navButton}>
            <p>{text}</p>
        </button>
    )
}