import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { useDocumentTitle } from "@/lib/document-title";

export default function NotFound() {
  useDocumentTitle(`404 — ${profile.name}`);

  return (
    <Container>
      <Section className="py-24 sm:py-32">
        <div className="space-y-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            404 · Not Found
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            This page does not exist.
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            The route you requested could not be found or may have moved.
          </p>
          <div className="pt-2">
            <Button asChild variant="outline" size="sm" className="group">
              <Link to="/">
                <ArrowLeft
                  className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Back to Home</span>
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </Container>
  );
}
