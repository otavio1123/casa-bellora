interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <header className="container-page pt-14 pb-12 lg:pt-24 lg:pb-16">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 max-w-[18ch] font-display text-title text-balance text-olive-900">
        {title}
      </h1>
      {description ? <p className="mt-6 max-w-[60ch] text-lg leading-8">{description}</p> : null}
      {children}
    </header>
  );
}
