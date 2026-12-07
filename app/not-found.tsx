import Link from "next/link"

export default function NotFound() {
    return (
        <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
            <div>
                <h1 style={{ fontFamily: "var(--font-serif)", fontWeight: 500, fontSize: 48 }}>Page not found.</h1>
                <p style={{ marginTop: 16 }}>
                    <Link href="/" style={{ textDecoration: "underline" }}>
                        Back to CuePoint
                    </Link>
                </p>
            </div>
        </main>
    )
}
