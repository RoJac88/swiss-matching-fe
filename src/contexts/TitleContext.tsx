import { createSignal, type JSXElement, createContext, useContext } from 'solid-js';
import { MetaProvider } from '@solidjs/meta';

const baseName = 'Swiss Manager'

function makeTitleContext() {
  const [title, setTitle] = createSignal(baseName);
  const setTournamentTitle = (name: string) => setTitle(`${baseName} - ${name}`);
  const resetTitle = () => setTitle(baseName);
  return { title,setTournamentTitle, resetTitle } as const
}

type TitleContextType = ReturnType<typeof makeTitleContext>;
const TitleContext = createContext<TitleContextType>();

export function TitleProvider(props: { children: JSXElement }) {
  return (
    <MetaProvider>
      <TitleContext.Provider value={makeTitleContext()}>
        {props.children}
      </TitleContext.Provider>
    </MetaProvider>
  );
}

export function useTitle() {
  const ctx = useContext(TitleContext);
  if (!ctx) throw new Error('useTitle must be used within an TitleProvider');
  return ctx;
}

