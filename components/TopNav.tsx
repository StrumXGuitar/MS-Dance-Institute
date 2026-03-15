import Link from "next/link";

export function TopNav() {
  return (
    <header className="topbar">
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>🔥 MS Dance Institute</strong>
        <nav style={{ display: "flex", gap: 16 }}>
          <Link href="/">Home</Link>
          <Link href="/signup">Sign Up</Link>
          <Link href="/signin">Sign In</Link>
          <Link href="/dashboard/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
