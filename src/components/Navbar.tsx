"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const pathname = usePathname()
    return (
        <nav className={styles.navbar} aria-label="Navigation principale">
            <Link href="/" className={styles.logo}>
                Code<span>Blueprint</span>
            </Link>
            <ul className={styles.links}>
                <li>
                    <Link href="/" className={pathname === "/" ? styles.active : ""} aria-current={pathname === "/" ? "page" : undefined}>Accueil</Link>
                </li>
                <li>
                    <Link href="/catalogue" className={pathname === "/catalogue" ? styles.active : ""} aria-current={pathname === "/catalogue" ? "page" : undefined}>Catalogue</Link>
                </li>
            </ul>
        </nav>
    )
}
