interface RouteScaffoldProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function RouteScaffold({ eyebrow, title, description, children }: RouteScaffoldProps) {
  return (
    <main
      id="conteudo-principal"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <p className="text-sm font-semibold tracking-[0.16em] text-brown-700 uppercase">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl font-display text-5xl leading-none font-semibold text-olive-900 sm:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite-900/80">{description}</p>
      {children}
    </main>
  );
}
