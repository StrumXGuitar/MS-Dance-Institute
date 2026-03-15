import { STORE_PRODUCTS } from "@/lib/constants";

export function StoreGrid() {
  return (
    <section className="card" style={{ padding: 20 }}>
      <h2 className="section-title">Our Online Store</h2>
      <div className="grid grid-4">
        {STORE_PRODUCTS.map((item) => (
          <article key={item.id} className="card" style={{ padding: 14 }}>
            <h3>{item.name}</h3>
            <p>MRP ₹{item.mrp}</p>
            <p><strong>Price ₹{item.price}</strong></p>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary">Add to cart</button>
              <button className="btn btn-accent">Buy now</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
