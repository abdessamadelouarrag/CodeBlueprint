import type { Pattern } from "../types/pattern";

export const patterns: Pattern[] = [
    {
        id: 1,
        name: "Singleton",
        slug: "singleton",
        categoryId: 1,

        summary:
            "Garantir qu'une classe possède une seule instance accessible depuis plusieurs parties de l'application.",

        problem:
            "Plusieurs composants créent chacun leur propre configuration, ce qui peut entraîner des incohérences.",

        solution:
            "Rendre le constructeur privé et fournir une méthode statique qui retourne toujours la même instance.",

        code: `class Configuration {
    private static instance: Configuration;

    private constructor() {}

    static getInstance(): Configuration {
        if (!Configuration.instance) {
            Configuration.instance = new Configuration();
        }

        return Configuration.instance;
    }
}

const config1 = Configuration.getInstance();
const config2 = Configuration.getInstance();

console.log(config1 === config2); // true`,

        advantages: [
            "Contrôle de la création des instances",
            "Partage d'une configuration commune"
        ],

        disadvantages: [
            "État global difficile à contrôler",
            "Tests unitaires plus complexes"
        ],

        useCases: [
            "Gestion de configuration",
            "Service de journalisation"
        ]
    },
    {
        id: 2,
        name: "Factory Method",
        slug: "factory-method",
        categoryId: 1,

        summary:
            "Laisser chaque sous-classe choisir l’objet à créer pour une étape d’un traitement commun.",

        problem:
            "Une école exporte ses notes en CSV et en JSON. Si chaque exporteur réécrit la vérification des notes, les règles de validation risquent de diverger.",

        solution:
            "La classe Exporteur valide les notes avant de demander un formateur à sa méthode de fabrication. Chaque sous-classe redéfinit cette méthode pour choisir le format.",

        code: `interface Formateur {
    convertir(notes: number[]): string
}

class Csv implements Formateur {
    convertir(notes: number[]) { return notes.join(",") }
}

class Json implements Formateur {
    convertir(notes: number[]) { return JSON.stringify(notes) }
}

abstract class Exporteur {
    protected abstract creerFormateur(): Formateur

    exporter(notes: number[]) {
        if (notes.some(n => !Number.isFinite(n) || n < 0 || n > 20)) {
            throw new Error("Note invalide")
        }
        return this.creerFormateur().convertir(notes)
    }
}

class ExportCsv extends Exporteur {
    protected creerFormateur() { return new Csv() }
}

class ExportJson extends Exporteur {
    protected creerFormateur() { return new Json() }
}

console.log(new ExportCsv().exporter([12, 18])) // 12,18
console.log(new ExportJson().exporter([12, 18])) // [12,18]`,

        advantages: [
            "La validation reste au même endroit.",
            "Un nouveau format peut réutiliser le traitement commun."
        ],

        disadvantages: [
            "Chaque format ajoute une sous-classe.",
            "Si seul le formatage varie, une simple fonction passée en argument peut suffire."
        ],

        useCases: [
            "Exporter des rapports dans plusieurs formats.",
            "Créer des composants graphiques adaptés à chaque plateforme."
        ]
    },
    {
        id: 3,
        name: "Adapter",
        slug: "adapter",
        categoryId: 2,

        summary:
            "Traduire les appels ou les données d’un service pour respecter l’interface attendue par le reste du programme.",

        problem:
            "Un lecteur vidéo demande une durée en secondes. L’ancien service renvoie des millisecondes et expose une méthode différente.",

        solution:
            "L’adaptateur implémente le contrat du lecteur. Il interroge le service existant et convertit les millisecondes en secondes à un seul endroit.",

        code: `interface Duree {
    secondes(): number
}

class AncienService {
    lireDureeMs() { return 90500 }
}

class AdaptateurDuree implements Duree {
    constructor(private service: AncienService) {}

    secondes() {
        return this.service.lireDureeMs() / 1000
    }
}

const duree: Duree = new AdaptateurDuree(new AncienService())
console.log(duree.secondes()) // 90.5`,

        advantages: [
            "Le lecteur conserve son interface.",
            "La conversion se teste indépendamment du lecteur."
        ],

        disadvantages: [
            "Une classe supplémentaire sépare le lecteur du service.",
            "Un changement d’unité côté fournisseur peut rendre la conversion incorrecte."
        ],

        useCases: [
            "Intégrer une ancienne bibliothèque.",
            "Uniformiser les réponses de plusieurs fournisseurs."
        ]
    },
    {
        id: 4,
        name: "Facade",
        slug: "facade",
        categoryId: 2,

        summary:
            "Proposer une opération simple qui coordonne plusieurs services.",

        problem:
            "Pour lancer une leçon, chaque écran doit charger la vidéo, retrouver la position de lecture puis démarrer le lecteur. Un écran peut oublier une étape.",

        solution:
            "La façade expose reprendre(id). Elle orchestre les appels dans le bon ordre et laisse chaque service gérer sa spécialité.",

        code: `class CatalogueVideo {
    fichier(id: string) { return id + ".mp4" }
}

class Progression {
    position(id: string) { return id === "adapter" ? 45 : 0 }
}

class Lecteur {
    lire(fichier: string, position: number) {
        console.log(fichier, position)
    }
}

class SalleDeCours {
    private catalogue = new CatalogueVideo()
    private progression = new Progression()
    private lecteur = new Lecteur()

    reprendre(id: string) {
        const fichier = this.catalogue.fichier(id)
        const debut = this.progression.position(id)
        this.lecteur.lire(fichier, debut)
    }
}

new SalleDeCours().reprendre("adapter") // adapter.mp4 45`,

        advantages: [
            "Les écrans appellent une seule méthode.",
            "L’ordre des opérations se modifie à un seul endroit."
        ],

        disadvantages: [
            "Une façade trop large peut accumuler des responsabilités.",
            "L’interface simplifiée ne couvre pas toujours les usages avancés."
        ],

        useCases: [
            "Reprendre un cours vidéo.",
            "Coordonner une réservation entre plusieurs services."
        ]
    },
    {
        id: 5,
        name: "Strategy",
        slug: "strategy",
        categoryId: 3,

        summary:
            "Changer la règle de calcul utilisée par une opération sans réécrire cette opération.",

        problem:
            "Le panier applique des remises différentes selon l’offre choisie. Ajouter toutes les règles dans la fonction de paiement complique sa lecture et ses tests.",

        solution:
            "Chaque règle devient une fonction du même type. Le panier reçoit la règle choisie au moment de calculer le total en centimes.",

        code: `type Remise = (montant: number) => number

const standard: Remise = montant => montant
const etudiant: Remise = montant => Math.round(montant * 0.8)

function total(prix: number[], appliquer: Remise) {
    const somme = prix.reduce((acc, valeur) => acc + valeur, 0)
    return appliquer(somme)
}

console.log(total([3000, 2000], standard)) // 5000
console.log(total([3000, 2000], etudiant)) // 4000`,

        advantages: [
            "Chaque remise se teste séparément.",
            "Le calcul du panier reste identique quand une offre est ajoutée."
        ],

        disadvantages: [
            "L’appelant doit choisir la bonne règle.",
            "Les stratégies doivent partager les mêmes conventions de calcul et d’arrondi."
        ],

        useCases: [
            "Calculer une remise commerciale.",
            "Choisir un algorithme de tri selon les données."
        ]
    },
    {
        id: 6,
        name: "Observer",
        slug: "observer",
        categoryId: 3,

        summary:
            "Prévenir plusieurs abonnés lorsqu’un événement se produit, sans imposer leur comportement à la source.",

        problem:
            "Lors de la publication d’un cours, il faut mettre à jour le catalogue et avertir les abonnés. Des appels directs lieraient la publication à chaque nouveau canal.",

        solution:
            "La source garde un ensemble de fonctions abonnées. Elle leur transmet le titre à la publication et permet à chacune de se désabonner.",

        code: `type Abonne = (titre: string) => void

class Publications {
    private abonnes = new Set<Abonne>()

    abonner(fn: Abonne) {
        this.abonnes.add(fn)
        return () => this.abonnes.delete(fn)
    }

    publier(titre: string) {
        for (const fn of this.abonnes) fn(titre)
    }
}

const cours = new Publications()
cours.abonner(titre => console.log("Catalogue", titre))
const quitter = cours.abonner(titre => console.log("Alerte", titre))

cours.publier("Strategy") // Catalogue Strategy puis Alerte Strategy
quitter()
cours.publier("Observer") // Catalogue Observer`,

        advantages: [
            "On peut ajouter un abonné sans modifier la publication.",
            "Chaque abonné peut se retirer indépendamment."
        ],

        disadvantages: [
            "Un oubli de désabonnement peut retenir des objets en mémoire.",
            "Dans cet exemple synchrone, une exception peut empêcher les notifications suivantes."
        ],

        useCases: [
            "Signaler la publication d’un cours.",
            "Actualiser plusieurs graphiques quand une mesure change."
        ]
    }
];
