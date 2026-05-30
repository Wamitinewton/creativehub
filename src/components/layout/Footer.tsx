import { Sparkles, Globe, Send, Link } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-velvet-espresso text-warm-parchment">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={20} className="text-golden-amber" />
            <span className="font-display text-lg font-bold text-linen-mist">CreativeHub</span>
          </div>
          <p className="text-sm text-soft-sage leading-relaxed max-w-xs">
            Discover events that matter. Curated experiences from organisers who care.
            Built by a community, for the community.
          </p>
          <div className="flex items-center gap-4 mt-6">
            {[Globe, Send, Link].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-soft-sage hover:text-golden-amber transition-colors duration-150"
                aria-label="Social link"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {[
          {
            heading: 'Explore',
            links: ['All Events', 'Featured', 'Free Events', 'Online Events'],
          },
          {
            heading: 'Company',
            links: ['About Us', 'Partners', 'Press', 'Contact'],
          },
        ].map((col) => (
          <div key={col.heading}>
            <h4 className="font-body font-semibold text-linen-mist text-sm mb-4">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-soft-sage hover:text-linen-mist transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-warm-umber/30 px-6 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-xs text-soft-sage">© 2026 CreativeHub. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="text-xs text-soft-sage hover:text-linen-mist transition-colors">Privacy</a>
          <a href="#" className="text-xs text-soft-sage hover:text-linen-mist transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  )
}
