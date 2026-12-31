import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ContactCTAProps = {
  title: string;
  description: string;
  label?: string;
  href?: string;
  note?: string;
};

export function ContactCTA({
  title,
  description,
  label = "Hubungi saya",
  href = "/contact",
  note = "// kontak",
}: ContactCTAProps) {
  return (
    <section
      data-reveal
      className="mt-16 bg-accent text-on-accent min-[900px]:mt-20"
    >
      <Container className="py-16 min-[900px]:py-20">
        <div className="grid items-end gap-8 min-[900px]:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="mb-4 font-mono text-xs leading-[1.6] font-medium tracking-[0.04em] text-on-accent/70">
              {note}
            </p>
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.375rem)] leading-[1.05] font-semibold tracking-[-0.032em]">
              {title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.65] text-on-accent/75">
              {description}
            </p>
          </div>
          <ButtonLink
            href={href}
            variant="ink"
            className="group justify-self-start min-[900px]:mb-1 min-[900px]:justify-self-end"
          >
            {label}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
