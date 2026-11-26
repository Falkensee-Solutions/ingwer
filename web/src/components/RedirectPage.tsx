import Link from "next/link";
import { Container } from "@/components/Container";
import { withBasePath } from "@/lib/basePath";

export function RedirectPage({ target }: { target: string }) {
  const destination = withBasePath(target);
  const redirectDestination = destination.endsWith("/")
    ? destination
    : `${destination}/`;

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${redirectDestination}`} />
      <meta name="robots" content="noindex,follow" />
      <Container padding="lg">
        <p>
          <Link href={target} className="text-[color:var(--color-primary)]">
            Weiter zur neuen Seite
          </Link>
        </p>
      </Container>
    </>
  );
}
