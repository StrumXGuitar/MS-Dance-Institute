"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { ADMIN_CREDENTIALS } from "@/lib/constants";

export default function SignInPage() {
  const [resetMessage, setResetMessage] = useState("");
  const router = useRouter();

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const username = String(fd.get("username"));
    const password = String(fd.get("password"));

    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      router.push("/dashboard/admin");
      return;
    }

    router.push("/dashboard/student");
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const username = String(fd.get("username"));
    const response = await fetch("/api/reset-password-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username })
    });
    const result = await response.json();
    setResetMessage(result.message);
  }

  return (
    <>
      <TopNav />
      <main className="container" style={{ padding: "20px 0", display: "grid", gap: 16 }}>
        <section className="card" style={{ padding: 20 }}>
          <h1 className="section-title">Sign In</h1>
          <form onSubmit={login} className="grid" style={{ maxWidth: 450 }}>
            <label>Username<input name="username" required /></label>
            <label>Password<input name="password" type="password" required /></label>
            <button className="btn btn-primary">Sign In</button>
          </form>
          <p>Admin login: <code>MS@Patna / ManojKumar</code></p>
        </section>

        <section className="card" style={{ padding: 20 }}>
          <h2 className="section-title">Reset Password</h2>
          <form onSubmit={resetPassword} className="grid" style={{ maxWidth: 450 }}>
            <label>Username<input name="username" required /></label>
            <button className="btn btn-accent">Send Reset Request to Admin</button>
          </form>
          <p>{resetMessage || "Admin can approve and auto-generate a password to send through WhatsApp."}</p>
        </section>
      </main>
    </>
  );
}
