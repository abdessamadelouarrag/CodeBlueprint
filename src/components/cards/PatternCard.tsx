import type { Pattern } from "../../types/pattern";
import Link from "next/link";
import styles from "./PatternCard.module.css";

interface Props{
    pattern: Pattern;
    categoryName: string
}

export default function PatternCard({pattern, categoryName}: Props){
    return(
        <article className={styles.card}>
            <span className={styles.label}>{categoryName}</span>
            <h2>{pattern.name}</h2>
            <p>{pattern.summary}</p>
            <Link className={styles.link} href={`/cours/${pattern.slug}`} aria-label={`Voir le cours ${pattern.name}`}>
                Voir le cours <span aria-hidden="true">→</span>
            </Link>
        </article>
    )
}
