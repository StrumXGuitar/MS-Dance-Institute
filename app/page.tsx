import Link from "next/link";
import { CourseGrid } from "@/components/CourseGrid";
import { StoreGrid } from "@/components/StoreGrid";
import { TopNav } from "@/components/TopNav";

export default function HomePage() {
  return (
    <>
      <TopNav />
      <main className="container" style={{ padding: "18px 0 28px", display: "grid", gap: 16 }}>
        <section className="card hero">
          <h1 style={{ fontSize: 38, margin: 0 }}>Welcome to MS Dance Institute</h1>
          <p>Learn Guitar, Dance, Drawing, Karate and more with online + offline batches.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link className="btn btn-accent" href="/signup">Get Started</Link>
            <Link className="btn btn-primary" href="/dashboard/admin">Admin Panel Demo</Link>
          </div>
        </section>
        <CourseGrid />
        <StoreGrid />
        <footer className="card" style={{ padding: 18, textAlign: "center" }}>
          Road No 3, Ramjaipal Rd, Patna, Bihar 801503 • Contact configurable from Admin Settings.
        </footer>
      </main>
    </>
  );
}
