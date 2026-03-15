import { ADMIN_MENU, CLEAR_DB_CODE, COURSES } from "@/lib/constants";

export default function AdminDashboardPage() {
  return (
    <main style={{ display: "grid", gridTemplateColumns: "260px 1fr" }}>
      <aside className="sidebar">
        <h2>MS Dance Institute</h2>
        <p>Admin: MS@Patna</p>
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
          {ADMIN_MENU.map((item) => (
            <li key={item} style={{ background: "#1d4ed8", padding: 8, borderRadius: 8 }}>{item}</li>
          ))}
        </ul>
      </aside>

      <section style={{ padding: 20, display: "grid", gap: 14 }}>
        <article className="card" style={{ padding: 18 }}>
          <h1 className="section-title">Pending Approvals</h1>
          <div className="grid grid-4">
            <div className="card" style={{ padding: 14 }}>Student Sign-Ups: 12</div>
            <div className="card" style={{ padding: 14 }}>Teacher Sign-Ups: 3</div>
            <div className="card" style={{ padding: 14 }}>Course Purchases: 8</div>
            <div className="card" style={{ padding: 14 }}>Password Resets: 4</div>
          </div>
        </article>

        <article className="card" style={{ padding: 18 }}>
          <h2 className="section-title">Courses (Editable by Admin)</h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th align="left">Course</th><th align="left">Fee</th><th align="left">Classes/Month</th><th align="left">Teacher</th><th align="left">Type</th><th align="left">Mode</th>
              </tr>
            </thead>
            <tbody>
              {COURSES.map((course) => (
                <tr key={course.id}>
                  <td>{course.name}</td><td>₹{course.fee}</td><td>{course.classesPerMonth}</td><td>{course.teacher}</td><td>{course.classType}</td><td>{course.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <article className="grid grid-3">
          <div className="card" style={{ padding: 16 }}>
            <h3>Teacher Payment Formula</h3>
            <p>Teacher payment = 70% × course price × number of students.</p>
            <p>Offline mode: schedule, group students, payment visibility.</p>
            <p>Online mode: full controls including chat, attendance and classes.</p>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <h3>Store Panel</h3>
            <p>Manage products, pending orders, ongoing orders, reviews and complaints.</p>
            <p>Coupon system and order approvals are available.</p>
          </div>
          <div className="card" style={{ padding: 16 }}>
            <h3>Settings & Security</h3>
            <p>Theme color, logo, contact us, about us, referral discount, registration fee, WhatsApp number.</p>
            <p>Database clear secure code: <strong>{CLEAR_DB_CODE}</strong></p>
          </div>
        </article>
      </section>
    </main>
  );
}
