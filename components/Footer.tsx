import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p>
          Content reflects my actual experience. Sections marked <span className="text-amber">illustrative</span> or{" "}
          <span className="text-mist">process knowledge</span> are examples, not client work.
        </p>
      </div>
    </footer>
  );
}
