## Packages
recharts | For crypto wallet charts and VM performance monitoring
framer-motion | For smooth page transitions and micro-interactions
date-fns | For chat timestamp formatting and date handling
clsx | For conditional class merging
tailwind-merge | For merging tailwind classes intelligently

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["Inter", "sans-serif"],
  display: ["Outfit", "sans-serif"],
  mono: ["JetBrains Mono", "monospace"],
}

Integration assumptions:
- Auth uses Replit Auth (provided in context)
- Chat uses /api/conversations endpoints (provided in context)
- Wallet, MiniApps, VMs use APIs defined in schema
- Dark mode is default
