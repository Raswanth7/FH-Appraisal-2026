import { ArrowLink } from "@/components/ui/arrow-link";
import { profile } from "@/content";

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12">
      <div className="flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-muted">
            {profile.role} · {profile.period}
          </p>
        </div>
        <div className="flex gap-8 text-lg">
          {profile.links.map((link) => (
            <ArrowLink key={link.href} href={link.href}>
              {link.label}
            </ArrowLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
