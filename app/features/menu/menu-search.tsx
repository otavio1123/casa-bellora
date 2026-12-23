import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavigationType, useNavigationType } from "react-router";

interface MenuSearchProps {
  query: string;
  onSearch: (query: string) => void;
}

export function MenuSearch({ query, onSearch }: MenuSearchProps) {
  const [draft, setDraft] = useState(query);
  const isTyping = useRef(false);
  const navigationType = useNavigationType();

  useEffect(() => {
    if (!isTyping.current || navigationType === NavigationType.Pop) setDraft(query);
  }, [query, navigationType]);

  return (
    <form
      role="search"
      className="w-full max-w-xl xl:w-72 xl:shrink-0"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="busca-cardapio" className="sr-only">
        Buscar por prato ou ingrediente
      </label>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-olive-900"
        />
        <input
          id="busca-cardapio"
          type="search"
          className="search-field"
          autoComplete="off"
          placeholder="Buscar prato ou ingrediente"
          value={draft}
          onBlur={() => {
            isTyping.current = false;
          }}
          onChange={(event) => {
            isTyping.current = true;
            setDraft(event.target.value);
            onSearch(event.target.value);
          }}
        />
      </div>
    </form>
  );
}
