import Link from "next/link";
import { COURSES } from "@/lib/constants";

export function CourseGrid() {
  return (
    <section className="card" style={{ padding: 20 }}>
      <h2 className="section-title">Our Courses</h2>
      <div className="grid grid-4">
        {COURSES.map((course) => (
          <article key={course.id} className="card" style={{ padding: 14 }}>
            <h3>{course.name}</h3>
            <p>₹{course.fee}/month • {course.classesPerMonth} classes</p>
            <p>{course.teacher} • {course.classType}</p>
            <Link className="btn btn-primary" href="/signup" style={{ display: "inline-block", marginTop: 8 }}>
              Start a Course
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
