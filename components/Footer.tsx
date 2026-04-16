export default function Footer() {
  return (
    <footer className="mt-24 border-t py-12" style={{ borderColor: "rgba(201,209,217,0.08)", background: "#161b22" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="font-bold text-xl mb-3" style={{
              background: "linear-gradient(135deg,#7b8cde,#c0c0c0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>ShopWave</div>
            <p className="text-sm leading-relaxed" style={{ color: "#8b949e" }}>
              Modern e-commerce for the next generation. Premium products, lightning delivery.
            </p>
          </div>
          {[
            { title: "Shop", links: ["All Products", "New Arrivals", "Flash Deals", "Categories"] },
            { title: "Support", links: ["FAQ", "Shipping Policy", "Returns", "Contact Us"] },
            { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4" style={{ color: "#c9d1d9" }}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-sm transition-opacity hover:opacity-100" style={{ color: "#8b949e" }}>{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t" style={{ borderColor: "rgba(201,209,217,0.06)" }}>
          <p className="text-xs" style={{ color: "#50595f" }}>© 2025 ShopWave. Built with Next.js + Tailwind. All rights reserved.</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Cookies"].map(l => (
              <a key={l} href="#" className="text-xs hover:opacity-100 transition-opacity" style={{ color: "#50595f" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
