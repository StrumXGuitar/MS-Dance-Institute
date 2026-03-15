import Link from "next/link";
import { FREEZE_RULES } from "@/lib/constants";

export default function StudentDashboardPage() {
  return (
    <main className="container" style={{ padding: "20px 0", display: "grid", gap: 14 }}>
      <section className="card" style={{ padding: 18 }}>
        <h1 className="section-title">Student Dashboard</h1>
        <p>My Courses • Upcoming Classes • Payment History • Refer & Earn • Join Live Class</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Link href="/purchase" className="btn btn-primary">Buy / Renew Course</Link>
          <button className="btn btn-accent">Join Ongoing Class</button>
        </div>
      </section>
      <section className="card" style={{ padding: 18 }}>
        <h2 className="section-title">Freeze Course Rules</h2>
        <ul>{FREEZE_RULES.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="card" style={{ padding: 18 }}>
        <h2 className="section-title">This Week Schedule</h2>
        <p>Mon 6PM Dance | Wed 7PM Guitar | Sat 9AM Karate</p>
      </section>
    </main>
  );
}
