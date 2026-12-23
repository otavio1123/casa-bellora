interface PageIntroProps {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <header className="surface-dark bg-olive-900">
      <div className="container-page pt-14 pb-14 lg:pt-24 lg:pb-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-[16ch] font-display text-statement text-balance">{title}</h1>
        {description ? <p className="mt-7 max-w-[56ch] text-lg leading-8">{description}</p> : null}
        {children}
      </div>
    </header>
  );
}
