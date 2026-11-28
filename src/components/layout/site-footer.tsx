import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="glass relative mt-auto border-x-0 border-b-0 border-t border-[#1677FF]/20">
      <span className="blue-hairline absolute inset-x-0 top-0 h-px" aria-hidden />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          AI Project Lab — turn an idea into a defendable student project.
        </p>
        <p className="flex flex-wrap gap-x-3 gap-y-1">
          <span lang="fr">Prêt pour FR / AR</span>
          <span aria-hidden>·</span>
          <Link
            href="/dashboard"
            className="underline-offset-4 hover:text-[#00D5FF] hover:underline"
          >
            Dashboard
          </Link>
        </p>
      </div>
    </footer>
  );
}
