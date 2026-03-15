"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { TopNav } from "@/components/TopNav";

export default function SignUpPage() {
  const [role, setRole] = useState<"student" | "teacher">("student");
  const [msg, setMsg] = useState("");

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, role })
    });
    const result = await response.json();
    setMsg(result.message);
    event.currentTarget.reset();
  }

  return (
    <>
      <TopNav />
      <main className="container" style={{ padding: "20px 0" }}>
        <section className="card" style={{ padding: 20, maxWidth: 760, margin: "0 auto" }}>
          <h1 className="section-title">Sign Up</h1>
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <button className="btn btn-primary" type="button" onClick={() => setRole("student")}>Student Sign Up</button>
            <button className="btn" type="button" onClick={() => setRole("teacher")}>Teacher Sign Up</button>
          </div>
          <form onSubmit={submitForm} className="grid grid-3">
            <div><label>Name<input name="name" required /></label></div>
            <div><label>Mobile No.<input name="mobile" required /></label></div>
            <div><label>Email ID<input name="email" type="email" required /></label></div>
            {role === "student" && (
              <>
                <div><label>Gender<select name="gender" required><option>Male</option><option>Female</option><option>Other</option></select></label></div>
                <div><label>Age<input name="age" type="number" required /></label></div>
                <div><label>Birthday<input name="birthday" type="date" required /></label></div>
                <div><label>City<input name="city" required /></label></div>
                <div><label>Hobby<input name="hobby" required /></label></div>
              </>
            )}
            {role === "teacher" && (
              <>
                <div><label>Qualifications<input name="qualifications" required /></label></div>
                <div><label>Requirements<textarea name="requirements" required /></label></div>
              </>
            )}
            <div><label>Username<input name="username" required /></label></div>
            <div><label>Password<input name="password" type="password" required /></label></div>
            <div><label>Confirm Password<input name="confirmPassword" type="password" required /></label></div>
            <button className="btn btn-primary" style={{ gridColumn: "1/-1" }} type="submit">Submit Sign Up</button>
          </form>
          <p>{msg || "After form submission, you will receive a notification when your account is activated by admin."}</p>
          <p>Already registered? <Link href="/signin">Sign in</Link></p>
        </section>
      </main>
    </>
  );
}
