const columns = [
  { title: "Order", links: ["Menu", "Build Your Pizza", "Track Order", "Coupons"] },
  { title: "Company", links: ["About", "Careers", "Contact", "Press"] },
  { title: "Support", links: ["Help Centre", "Refunds", "Terms", "Privacy"] },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <a href="/" className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-display font-bold text-sm">
              C
            </span>
            <span className="font-display font-semibold text-lg text-white">Crust &amp; Co.</span>
          </a>
          <p className="text-sm max-w-xs leading-relaxed">
            Stone-baked, built your way, delivered while it's still steaming.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-display font-semibold text-white text-sm mb-4">{col.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-white transition-colors focus-ring rounded-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-7xl mx-auto px-6 lg:px-10 py-6 text-xs text-white/40">
          © {new Date().getFullYear()} Crust & Co. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
