export default function TeacherDashboardPage() {
  return (
    <main className="container" style={{ padding: "20px 0", display: "grid", gap: 14 }}>
      <section className="card" style={{ padding: 18 }}>
        <h1 className="section-title">Teacher Dashboard</h1>
        <p>Approve assigned batches, mark attendance, schedule classes, create group communities and private messages.</p>
      </section>
      <section className="grid grid-3">
        <article className="card" style={{ padding: 16 }}>
          <h3>Attendance</h3>
          <p>Mark per student per class and share records with admin.</p>
        </article>
        <article className="card" style={{ padding: 16 }}>
          <h3>Class Scheduling</h3>
          <p>Create one-to-one and group batches for online/offline mode.</p>
        </article>
        <article className="card" style={{ padding: 16 }}>
          <h3>Student Birthdays</h3>
          <p>Weekly birthday tab with option to drop a message via chat.</p>
        </article>
      </section>
    </main>
  );
}
