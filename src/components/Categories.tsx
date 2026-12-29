import Link from "next/link";
import { categories } from "../data/categories";
import { patterns } from "../data/patterns";
import styles from "./Categories.module.css";

export default function Categories() {
    return (
        <section className={`container ${styles.categories}`}>
            <h2>Les catégories</h2>
            <div className={styles.columns}>
                {categories.map((category) => (
                    <article key={category.id}>
                        <h3>
                            <Link href={`/categories/${category.slug}`}>
                                {category.name} <span aria-hidden="true">→</span>
                            </Link>
                        </h3>
                        <ul>
                            {patterns.filter(pattern => pattern.categoryId === category.id).map(pattern => (
                                <li key={pattern.id}>
                                    <Link href={`/cours/${pattern.slug}`}>{pattern.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>
    );
}
