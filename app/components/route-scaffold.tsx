import { PageIntro } from "./page-intro";

interface RouteScaffoldProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}

/** Estrutura mínima das páginas ainda não implementadas. */
export function RouteScaffold({ children, ...intro }: RouteScaffoldProps) {
  return (
    <>
      <PageIntro {...intro} />
      {children ? <div className="container-page pb-section">{children}</div> : null}
    </>
  );
}
