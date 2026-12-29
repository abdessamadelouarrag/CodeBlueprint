import Hero from "../components/Hero"
import Categories from "../components/Categories"
import type { Metadata } from "next"
import FadeIn from "../components/animations/FadeIn";

export const metadata: Metadata = {
    title: "CodeBlueprint | Apprendre les Design Patterns",
    description:
        "Découvrez les Design Patterns à travers des cours pratiques et des exemples concrets en TypeScript.",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "CodeBlueprint | Apprendre les Design Patterns",
        description: "Découvrez les Design Patterns avec des exemples en TypeScript.",
        url: "/",
        siteName: "CodeBlueprint",
        locale: "fr_FR",
        type: "website",
    },
};

export default function Home() {
    return (
        <>
            <Hero />
            <FadeIn delay={0.1}>
                <Categories />
            </FadeIn>
        </>
    )
}