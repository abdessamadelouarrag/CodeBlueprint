import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
    title: "404 – Page introuvable | CodeBlueprint",
};

export default function NotFound() {
    return (
        <section className={styles.page}>
            <p className={styles.code}>404</p>
            <h1>Page introuvable</h1>
            <p className={styles.message}>
                Vérifiez l’adresse ou retrouvez votre cours dans le catalogue.
            </p>
            <div className={styles.actions}>
                <Link href="/catalogue">Explorer les cours</Link>
                <Link href="/">Retour à l’accueil</Link>
            </div>
        </section>
    );
}
