import type { Category } from "../types/category";

export const categories: Category[] = [
    {
        id: 1,
        name: "Creational",
        slug: "creational",
        description: "Les patterns liés à la création des objets."
    },
    {
        id: 2,
        name: "Structural",
        slug: "structural",
        description: "Les patterns qui permettent d'organiser et d'assembler des objets et des classes pour créer des structures flexibles et maintenables."
    },
    {
        id: 3,
        name: "Behavioral",
        slug: "behavioral",
        description: "Les patterns qui définissent la communication et la répartition des responsabilités entre les objets."
    }
];