"use client";

import { FormEvent, useMemo, useState } from "react";
import { TopNav } from "@/components/TopNav";

const UPI_ID = "msdance@upi";

export default function PurchasePage() {
  const [amount, setAmount] = useState(2000);
  const [message, setMessage] = useState("");

  const upiLink = useMemo(
    () => `upi://pay?pa=${UPI_ID}&pn=MS%20Dance%20Institute&am=${amount}&cu=INR`,
    [amount]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fd = new FormData(event.currentTarget);
    const response = await fetch("/api/course-purchase", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(fd.entries()))
    });
    const result = await response.json();
    setMessage(result.message);
  }

  return (
    <>
      <TopNav />
      <main className="container" style={{ padding: "20px 0" }}>
        <section className="card" style={{ padding: 20 }}>
          <h1 className="section-title">Purchase Course</h1>
          <form onSubmit={onSubmit} className="grid grid-3">
            <label>Preferred Days<input name="preferredDays" required placeholder="Mon/Wed/Fri" /></label>
            <label>WhatsApp Number<input name="whatsapp" required /></label>
            <label>Course Duration (months)
              <select name="durationMonths"><option value="1">1</option><option value="3">3</option><option value="6">6</option><option value="12">12</option></select>
            </label>
            <label>Apply Referral Code<input name="referralCode" /></label>
            <label>Coupon Code<input name="couponCode" /></label>
            <label>Amount (₹)
              <input type="number" name="amount" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </label>
            <label>Transaction ID<input name="transactionId" required /></label>
            <label>Payment Screenshot URL<input name="screenshotUrl" required placeholder="https://..." /></label>
            <div>
              <p>UPI ID: <strong>{UPI_ID}</strong></p>
              <a className="btn btn-primary" href={upiLink}>Open UPI App</a>
            </div>
            <button className="btn btn-accent" style={{ gridColumn: "1/-1" }}>Submit Payment for Admin Approval</button>
          </form>
          <p>{message}</p>
        </section>
      </main>
    </>
  );
}
