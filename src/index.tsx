/* @refresh reload */
import './css/reset.css';
import './css/theme.css';

import { render } from 'solid-js/web';
import 'solid-devtools';
import { Route, Router } from "@solidjs/router";
import { ApiProvider } from './contexts/ApiContext';
import { Tournaments } from './pages/Tournaments';
import { NewTournament } from './pages/NewTournament';
import { Tournament } from "./pages/Tournament";
import { Layout } from './layouts/Layout';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { MetaProvider, Title } from '@solidjs/meta';
import { TitleProvider } from './contexts/TitleContext';

const root = document.getElementById('root');

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    'Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?',
  );
}

render(
  () => (
    <TitleProvider>
      <ApiProvider>
        <Router root={Layout}>
          <Route path="/register" component={Register} />
          <Route path="/login" component={Login} />
          <Route path="/tournaments/new" component={NewTournament} />
          <Route path="/tournaments/:id" component={Tournament} />
          <Route path="/tournaments" component={Tournaments} />
          <Route path="/" component={Home}/>
          <Route path="*" component={NotFound}/>
        </Router>
      </ApiProvider>
    </TitleProvider>
), root!);
