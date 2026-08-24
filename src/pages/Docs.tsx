import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const DOCS_PASSWORD = import.meta.env.VITE_DOCS_PASSWORD?.trim();
const DOCS_AUTH_KEY = "pearlsphere-docs-auth";

const docModules = import.meta.glob("../content/docs/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const docs = Object.entries(docModules)
  .map(([path, content]) => {
    const slug = path.split("/").pop()?.replace(/\.md$/, "") ?? "index";
    const title =
      content.match(/^#\s+(.+)$/m)?.[1] ?? slug.replace(/-/g, " ");

    return { slug, title, content };
  })
  .sort((left, right) => left.title.localeCompare(right.title));

export default function Docs() {
  const { "*": splat } = useParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(
    () => sessionStorage.getItem(DOCS_AUTH_KEY) === "true",
  );

  const activeSlug = splat?.replace(/\/$/, "") || docs[0]?.slug;
  const activeDoc = useMemo(
    () => docs.find((doc) => doc.slug === activeSlug) ?? docs[0],
    [activeSlug],
  );

  const handleUnlock = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!DOCS_PASSWORD) {
      setError("Docs password is not configured.");
      return;
    }

    if (password === DOCS_PASSWORD) {
      sessionStorage.setItem(DOCS_AUTH_KEY, "true");
      setIsAuthorized(true);
      setError(null);
      return;
    }

    setError("Incorrect password. Try again.");
    setPassword("");
  };

  if (!DOCS_PASSWORD) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Docs unavailable</CardTitle>
            <CardDescription>
              Set <code className="text-xs">VITE_DOCS_PASSWORD</code> in your
              environment to enable in-app documentation.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>PearlSphere Docs</CardTitle>
            <CardDescription>Enter the docs password to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleUnlock}>
              <div className="space-y-2">
                <Label htmlFor="docs-password">Password</Label>
                <Input
                  id="docs-password"
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (error) setError(null);
                  }}
                  aria-invalid={Boolean(error)}
                  required
                />
                {error ? (
                  <p className="text-sm text-destructive" role="alert">{error}</p>
                ) : null}
              </div>
              <Button className="w-full" type="submit">
                Unlock docs
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row">
        <aside className="lg:w-64">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold">Docs</h1>
            <p className="text-sm text-muted-foreground">
              PearlSphere product documentation
            </p>
          </div>
          <nav className="space-y-1">
            {docs.map((doc) => (
              <Link
                key={doc.slug}
                to={`/docs/${doc.slug}`}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm transition-colors",
                  doc.slug === activeDoc?.slug
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {doc.title}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="prose prose-slate max-w-none flex-1 dark:prose-invert">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {activeDoc?.content ?? "# Documentation not found"}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
