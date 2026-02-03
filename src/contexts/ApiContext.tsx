import { createContext, createEffect, createSignal, JSXElement, useContext } from "solid-js";
import type { NewPlayer, NewRegistration, NewTournament } from "./apiTypes";
import { ToastList, showToast } from "../components/ui/ToastList";
import { jwtDecode, type JwtPayload } from "jwt-decode";

type JwtClaims = JwtPayload & { role: string; username: string };

const baseUrl = import.meta.env.VITE_API_URL;

function makeApiContext() {
  const [username, setUsername] = createSignal<string | null>(null);
  const [token, setToken] = createSignal<string | null>(null);
  const [role, setRole] = createSignal<string | null>(null);
  const getHeaders = () => ({ 'Content-Type': 'application/json', 'Authorization': `Bearer ${token()}` });

  createEffect(() => {
    const jwtToken = token() || localStorage.getItem('token');
    if (!jwtToken) return;
    if (!token()) setToken(jwtToken);
    const decoded = jwtDecode<JwtClaims>(jwtToken);
    setRole(decoded.role);
    setUsername(decoded.username)
  })

  const getPayloadOrThrow = async (response: Response) => {
    const json = await response.json();
    if (json.status !== 'success') {
      if (json.error?.code === 'TokenInvalid') {
        console.log('deleting invalid token');
        setToken(null);
        localStorage.removeItem('token');
        setUsername(null);
        localStorage.removeItem('username');
        setRole(null);
        localStorage.removeItem('role');
      }
      throw new Error(json.error.message, { cause: json.error.code });
    }
    return json.payload;
  } 

  const login = async (username: string, password: string) => {
    const body = JSON.stringify({ username, password });
    const response = await fetch(`${baseUrl}/login`, { method: 'POST', headers: getHeaders(), body });
    const payload = await getPayloadOrThrow(response);
    setToken(payload.token);
    localStorage.setItem('token', payload.token);
  }

  const logout = () => {
    const message = `User ${username()} has been logged out`;
    setToken(null);
    localStorage.removeItem('token');
    setUsername(null);
    localStorage.removeItem('username');
    setRole(null);
    localStorage.removeItem('role');
    showToast({ title: 'Logged out', message });
  }

  const createTournament = async (newTournament: NewTournament) => {
    const body = JSON.stringify(newTournament);
    const response = await fetch(`${baseUrl}/tournaments`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const getTournament = async (id: string) => {
    const response = await fetch(`${baseUrl}/tournaments/${id}`);
    return await getPayloadOrThrow(response);
  }

  const listTournaments = async () => {
    const response = await fetch(`${baseUrl}/tournaments`);
    return await getPayloadOrThrow(response);
  }

  const listPlayers = async () => {
    const response = await fetch(`${baseUrl}/players`);
    return await getPayloadOrThrow(response);
  }

  const generatePairings = async (id: number, firstColor?: string, inactiveScores?: any[]) => {
    const body = JSON.stringify({ firstColor, inactiveScores });
    const response = await fetch(`${baseUrl}/tournaments/${id}/pair`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const updateResult = async (tournamentId: number, roundId: number, boardId: number, result: string) => {
    const body = JSON.stringify({ tournamentId, roundId, boardId, result });
    const response = await fetch(`${baseUrl}/tournaments/${tournamentId}/result`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const changeStatus = async (id: number, status: string) => {
    const body = JSON.stringify({ id, status });
    const response = await fetch(`${baseUrl}/tournaments/player-status`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const getPlayerFromFide = async (fideId: number) => {
    const response = await fetch(`${baseUrl}/players/fide/${fideId}`);
    return await getPayloadOrThrow(response);
  }

  const createPlayer = async (newPlayer: NewPlayer) => {
    const body = JSON.stringify(newPlayer);
    const response = await fetch(`${baseUrl}/players`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const registerPlayer = async (tournamentId: number, registration: NewRegistration) => {
    const body = JSON.stringify(registration);
    const response = await fetch(`${baseUrl}/tournaments/${tournamentId}/register`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const registerUser = async (username: string, password: string, email?: string) => {
    const body = JSON.stringify({ username, password, email });
    const response = await fetch(`${baseUrl}/register`, { method: 'POST', headers: getHeaders(), body });
    return await getPayloadOrThrow(response);
  }

  const endTournament = async (tournamentId: number) => {
    const response = await fetch(`${baseUrl}/tournaments/${tournamentId}/end`, { method: 'POST', headers: getHeaders() });
    return await getPayloadOrThrow(response);
  }

  return {
    username,
    token,
    role,
    login,
    logout,
    createTournament,
    getTournament,
    listTournaments,
    endTournament,
    listPlayers,
    generatePairings,
    updateResult,
    changeStatus,
    getPlayerFromFide,
    createPlayer,
    registerPlayer,
    registerUser,
    showToast,
  } as const
}

type ApiContextType = ReturnType<typeof makeApiContext>;
const ApiContext = createContext<ApiContextType>();

export function ApiProvider(props: { children: JSXElement }) {
  return (
    <ApiContext.Provider value={makeApiContext()}>
      <>
      {props.children}
      <ToastList />
      </>
    </ApiContext.Provider>
  )
}

export function useApi() {
  const ctx = useContext(ApiContext);
  if (!ctx) throw new Error('useApi must be used within an ApiProvider');
  return ctx;
}

