const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

async function tursoRequest(stmt: string) {
  if (!url || !authToken) {
    throw new Error("Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN");
  }

  const endpoint = `${url.replace("libsql://", "https://")}/v2/pipeline`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${authToken}`
    },
    body: JSON.stringify({
      requests: [{ type: "execute", stmt: { sql: stmt } }]
    })
  });

  if (!response.ok) {
    throw new Error(`Turso request failed: ${response.status}`);
  }

  return response.json();
}

export async function bootstrapSchema() {
  const statements = [
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, role TEXT, name TEXT, username TEXT UNIQUE, password TEXT, status TEXT, mobile TEXT, email TEXT, birthday TEXT, qualification TEXT, requirements TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)",
    "CREATE TABLE IF NOT EXISTS courses (id INTEGER PRIMARY KEY, name TEXT, monthly_fee INTEGER, classes_per_month INTEGER, teacher_name TEXT, class_type TEXT, mode TEXT)",
    "CREATE TABLE IF NOT EXISTS enrollments (id INTEGER PRIMARY KEY, student_id INTEGER, course_id INTEGER, preferred_days TEXT, whatsapp TEXT, duration_months INTEGER, referral_code TEXT, status TEXT)",
    "CREATE TABLE IF NOT EXISTS payments (id INTEGER PRIMARY KEY, enrollment_id INTEGER, amount INTEGER, upi_id TEXT, transaction_id TEXT, screenshot_url TEXT, status TEXT)",
    "CREATE TABLE IF NOT EXISTS notices (id INTEGER PRIMARY KEY, audience TEXT, title TEXT, message TEXT, created_by TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)",
    "CREATE TABLE IF NOT EXISTS store_products (id INTEGER PRIMARY KEY, name TEXT, description TEXT, mrp INTEGER, price INTEGER, photos TEXT, stock INTEGER)",
    "CREATE TABLE IF NOT EXISTS reset_password_requests (id INTEGER PRIMARY KEY, username TEXT, status TEXT, generated_password TEXT, whatsapp_number TEXT)",
    "CREATE TABLE IF NOT EXISTS app_settings (id INTEGER PRIMARY KEY, upi_id TEXT, registration_fee INTEGER, referral_discount INTEGER, whatsapp_sender_number TEXT, about_us TEXT, contact_us TEXT, theme TEXT, secure_clear_code TEXT)",
    "CREATE TABLE IF NOT EXISTS attendance (id INTEGER PRIMARY KEY, teacher_id INTEGER, student_id INTEGER, course_id INTEGER, date TEXT, status TEXT)",
    "CREATE TABLE IF NOT EXISTS chats (id INTEGER PRIMARY KEY, sender_id INTEGER, receiver_id INTEGER, group_id TEXT, message TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"
  ];

  for (const stmt of statements) {
    await tursoRequest(stmt);
  }

  return { ok: true, message: "Schema bootstrapped." };
}
