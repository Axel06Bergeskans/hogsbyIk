import styles from "./pcHeader.module.css";
import headerImage from "../../Images/HikWhite.png"
import NavButton from "../navButton/NavButton";
import { FaHome, FaInfo, FaUsers } from "react-icons/fa";
import { Link } from "react-router";

export default function PcHeader() {
    return (
        <>
            <div className={styles.nav}>
                <img src={headerImage} alt="HIK_Logotyp" />
                <div className={styles.wall} />
                <NavButton icon={<FaHome />} text="Hem" to="/"/>
                <NavButton icon={<FaInfo />} text="HIK" to="/about"/>
                <NavButton icon={<FaUsers />} text="Styrelse" to="/board"/>
            </div>
        </>
    );
}