import styles from "./pcHeader.module.css";
import headerImage from "../../Images/HikWhite.png"
import NavButton from "../navButton/NavButton";

export default function PcHeader() {
    return (
        <>
            <div className={styles.nav}>
                <img src={headerImage} alt="HIK_Logotyp" />
                <div className={styles.wall} />
                    <NavButton text="Hem"/>
                    <NavButton text="Om HIK"/>
                    <NavButton text="Styrelse"/>
            </div>

        </>
    );
}