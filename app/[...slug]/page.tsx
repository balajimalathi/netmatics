import { MDXRemote } from "next-mdx-remote/rsc";
import { readFile } from "fs/promises";
import { join } from "path";
import { notFound } from "next/navigation";
import matter from "gray-matter";
import { Navigation } from "@/components/navigation";
import { BackgroundEffects } from "@/components/background-effects";

interface PageProps {
  params: Promise<{
    slug: string[];
  }>;
}

async function getPageContent(slug: string[]) {
  const filePath = join(process.cwd(), "content", "pages", `${slug.join("/")}.mdx`);

  try {
    const fileContent = await readFile(filePath, "utf-8");
    const { content, data } = matter(fileContent);
    return { content, frontmatter: data };
  } catch (error) {
    console.error(`Failed to read file at ${filePath}:`, error);
    return null;
  }
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const page = await getPageContent(slug);
  
  if (!page) {
    return {
      title: "Page Not Found",
    };
  }

  return {
    title: (page.frontmatter.title as string) || slug.join(" "),
    description: (page.frontmatter.description as string) || "",
  };
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const page = await getPageContent(slug);

  if (!page) {
    notFound();
  }

  const components = {
    h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h1 className="text-4xl font-bold mb-6 mt-8 text-foreground" {...props} />
    ),
    h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2 className="text-3xl font-semibold mb-4 mt-6 text-foreground" {...props} />
    ),
    h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3 className="text-2xl font-semibold mb-3 mt-5 text-foreground" {...props} />
    ),
    p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
      <p className="mb-4 text-muted-foreground leading-relaxed" {...props} />
    ),
    ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
      <ul className="list-disc list-inside mb-4 space-y-2 text-muted-foreground" {...props} />
    ),
    ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
      <ol className="list-decimal list-inside mb-4 space-y-2 text-muted-foreground" {...props} />
    ),
    li: (props: React.HTMLAttributes<HTMLLIElement>) => (
      <li className="ml-4" {...props} />
    ),
    a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
      <a className="text-primary hover:underline" {...props} />
    ),
    strong: (props: React.HTMLAttributes<HTMLElement>) => (
      <strong className="font-semibold text-foreground" {...props} />
    ),
    code: (props: React.HTMLAttributes<HTMLElement>) => (
      <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props} />
    ),
    blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
      <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground" {...props} />
    ),
  };

  return (
    <div className="inspiration-page scroll-smooth bg-background selection:bg-emerald-500/30 font-sans min-h-screen">
      <BackgroundEffects />
      <Navigation />
      <main className="container mx-auto px-4 py-32 max-w-7xl relative z-10">
        <article className="prose prose-invert max-w-none text-foreground">
          {page.frontmatter.title && (
            <h1 className="text-4xl font-bold mb-8 text-foreground">
              {page.frontmatter.title as string}
            </h1>
          )}
          {page.frontmatter.date && (
            <p className="text-sm text-muted-foreground mb-8">
              Last updated: {new Date(page.frontmatter.date as string).toLocaleDateString()}
            </p>
          )}
          <MDXRemote source={page.content} components={components} />
        </article>
      </main>
    </div>
  );
}
