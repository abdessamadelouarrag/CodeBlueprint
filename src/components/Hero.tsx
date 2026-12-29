import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={`container ${styles.hero}`}>
            <div>
                <h1>Comprendre les <br />Design Patterns<span>.</span></h1>
                <p>
                    Un design pattern est une solution à un problème de conception
                    qui revient souvent. Découvrez comment l’appliquer en TypeScript.
                </p>
                <Link href="/catalogue" className={styles.cta}>Explorer les cours →</Link>
            </div>
            <figure className={styles.example}>
                <figcaption>
                    <Image src="/typescript.svg" alt="TypeScript" width={18} height={18} />
                    strategy.ts
                </figcaption>
                <pre aria-label="Deux stratégies de tarification">
                    <code>
                        <b>type</b> Tarif = (n: <em>number</em>) =&gt; <em>number</em>
                        {"\n\n"}<b>const</b> normal: Tarif = n =&gt; n
                        {"\n"}<b>const</b> promo: Tarif = n =&gt; n * <em>0.8</em>
                        {"\n\n"}normal(<em>100</em>) <span>// 100</span>
                        {"\n"}promo(<em>100</em>)  <span>// 80</span>
                    </code>
                </pre>
                <Link href="/cours/strategy">Voir le cours Strategy →</Link>
            </figure>
        </section>
    );
}
