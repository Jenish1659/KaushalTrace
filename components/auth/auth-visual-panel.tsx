import { BriefcaseBusiness, ClipboardPenLine, Images, Layers, Share2, ShieldCheck, UserRoundSearch } from "lucide-react";

const benefits = {
  login: [
    { text: "Record Your Work", icon: ClipboardPenLine },
    { text: "Build Your Skills", icon: Layers },
    { text: "Get Verified", icon: ShieldCheck },
    { text: "Share Your Profile", icon: Share2 },
  ],
  register: [
    { text: "Showcase Your Work", icon: Images },
    { text: "Get Verified Skills", icon: ShieldCheck },
    { text: "Build Your Portfolio", icon: BriefcaseBusiness },
    { text: "Find Better Opportunities", icon: UserRoundSearch },
  ],
} as const;

export function AuthVisualPanel({ variant }: { variant: keyof typeof benefits }) {
  return (
    <ul className="auth-benefits" aria-label="KaushalTrace profile benefits">
      {benefits[variant].map(({ text, icon: Icon }) => (
        <li key={text}>
          <span><Icon aria-hidden="true" strokeWidth={1.7} /></span>
          {text}
        </li>
      ))}
    </ul>
  );
}
