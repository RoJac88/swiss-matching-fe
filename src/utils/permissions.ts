export function canEditTournament(
  username: string | null,
  role: string | null,
  tOwner: string,
  endDate?: number,
) {
  if (!username) return false;
  if (endDate) return false;
  if (role === 'admin') return true;
  if (username === tOwner) return true;
  return false;
}
