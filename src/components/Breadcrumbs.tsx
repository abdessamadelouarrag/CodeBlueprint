import Link from "next/link";
import styles from "./Breadcrumbs.module.css";

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface Props {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: Props) {
    return (
        <nav className={styles.breadcrumbs} aria-label="Fil d'Ariane">
            <ol>
                {items.map((item) => (
                    <li key={item.label}>
                        {item.href ? (
                            <Link href={item.href}>
                                {item.label}
                            </Link>
                        ) : (
                            <span aria-current="page">
                                {item.label}
                            </span>
                        )}
                    </li>
                ))}
            </ol>
        </nav>
    );
}
