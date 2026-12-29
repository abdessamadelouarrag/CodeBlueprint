import { categories } from "../../../data/categories";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { patterns } from "../../../data/patterns";
import PatternCard from "../../../components/cards/PatternCard";
import Breadcrumbs from "../../../components/Breadcrumbs";


interface Props {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return categories.map((category) => ({
        slug: category.slug,
    }));
}

export async function generateMetadata(
    { params }: Props
): Promise<Metadata> {

    const { slug } = await params;

    const category = categories.find(
        (category) => category.slug === slug
    );

    if (!category) {
        notFound();
    }

    const title = `${category.name} Design Patterns | CodeBlueprint`;
    const url = `/categories/${category.slug}`;

    return {
        title,
        description: category.description,
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description: category.description,
            url,
            siteName: "CodeBlueprint",
            locale: "fr_FR",
            type: "website",
        },
    };
}

export default async function CategoryPage({ params }: Props) {
    const { slug } = await params;

    const category = categories.find(
        (category) => category.slug === slug
    );


    if (!category) {
        notFound()
    }

    const categoryPattern = patterns.filter(
        (pattern) => pattern.categoryId === category.id
    )

    return (
        <section className="container listing">
            <Breadcrumbs
                items={[
                    { label: "Accueil", href: "/" },
                    { label: category.name }
                ]}
            />
            <h1>{category.name}</h1>
            <p>{category.description}</p>
            <div className="card-grid">
                {categoryPattern.map((pattern) => (
                    <PatternCard
                        key={pattern.id}
                        pattern={pattern}
                        categoryName={category.name}
                    />
                ))}
            </div>
        </section>
    );
}
