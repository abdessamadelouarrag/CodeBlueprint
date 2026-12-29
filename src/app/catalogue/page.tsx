import type { Metadata } from "next";
import { patterns } from "../../data/patterns";
import { categories } from "../../data/categories";
import PatternCard from "../../components/cards/PatternCard";
import Breadcrumbs from "../../components/Breadcrumbs";

export const metadata: Metadata = {
    title: "Catalogue des Design Patterns | CodeBlueprint",
    description: "Explorez les Design Patterns de création, de structure et de comportement avec des exemples en TypeScript.",
    alternates: {
        canonical: "/catalogue",
    },
    openGraph: {
        title: "Catalogue des Design Patterns | CodeBlueprint",
        description: "Explorez les trois familles de Design Patterns.",
        url: "/catalogue",
        siteName: "CodeBlueprint",
        locale: "fr_FR",
        type: "website",
    },
};

export default function Catalogue() {
    return (
        <section className="container listing">
            <Breadcrumbs
                items={[
                    { label: 'Accueil', href: "/" },
                    { label: "Catalogue" }
                ]}
            />
            <h1>Catalogue</h1>
            <div className="card-grid">
                {patterns.map((pattern) => {
                    const category = categories.find(
                        (category) => category.id === pattern.categoryId
                    );
                    return (
                        <PatternCard key={pattern.id} pattern={pattern} categoryName={category?.name ?? ""} />
                    )
                })}
            </div>
        </section>
    )
}
