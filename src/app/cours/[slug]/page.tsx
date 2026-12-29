import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { categories } from "../../../data/categories";
import { patterns } from "../../../data/patterns";
import type { Metadata } from "next";
import { baseUrl } from "../../../lib/site";
import styles from "./course.module.css";

interface Props {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return patterns.map((pattern) => ({
        slug: pattern.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const pattern = patterns.find((pattern) => pattern.slug === slug)
    if (!pattern) {
        notFound()
    }
    const url = `/cours/${pattern.slug}`;

    return {
        title: `${pattern.name} - Cours Design Patterns | CodeBlueprint`,
        description: pattern.summary,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title: `${pattern.name} | CodeBlueprint`,
            description: pattern.summary,
            url,
            siteName: "CodeBlueprint",
            locale: "fr_FR",
            type: "article",
        },
    };
}

export default async function CoursePage({ params }: Props) {
    const { slug } = await params;
    const pattern = patterns.find((pattern) => pattern.slug === slug)

    if (!pattern) {
        notFound()
    }

    const category = categories.find((category) => category.id === pattern.categoryId);
    if (!category) {
        notFound();
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: pattern.name,
        description: pattern.summary,
        articleSection: category.name,
        inLanguage: "fr",
        url: `${baseUrl}/cours/${pattern.slug}`,
        isAccessibleForFree: true,
    };

    return (
        <article className={`container ${styles.course}`}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Breadcrumbs
                items={[
                    { label: "Accueil", href: "/" },
                    { label: category.name, href: `/categories/${category.slug}` },
                    { label: pattern.name }
                ]}
            />
            <div className={styles.lesson}>
                <div className={styles.intro}>
                    <h1>{pattern.name}</h1>
                    <p>{pattern.summary}</p>
                </div>
                <h2 id="probleme">Problème</h2>
                <p>{pattern.problem}</p>
                <h2 id="solution">Solution</h2>
                <p>{pattern.solution}</p>
                <h2 id="exemple">Exemple TypeScript</h2>
                <figure className={styles.editor}>
                    <figcaption>{pattern.slug}.ts</figcaption>
                    <pre tabIndex={0} aria-label="Exemple de code TypeScript"><code>{pattern.code}</code></pre>
                </figure>
                <h2 id="avantages">Avantages</h2>
                <ul>
                    {
                        pattern.advantages.map((p) => (
                            <li key={p}>{p}</li>
                        ))
                    }
                </ul>
                <h2 id="limites">Inconvénients</h2>
                <ul>
                    {
                        pattern.disadvantages.map((p) => (
                            <li key={p}>{p}</li>
                        ))
                    }
                </ul>
                <h2 id="utilisations">Cas d’utilisation</h2>
                <ul>
                    {
                        pattern.useCases.map((p) => (
                            <li key={p}>{p}</li>
                        ))
                    }
                </ul>
            </div>
        </article>
    )

}
