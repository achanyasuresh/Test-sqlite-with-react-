import { useEffect, useState } from "react";
import { getGames, addGame, deleteGame } from "../services/gameService";
import type { Game } from "../types";

export default function GamePage() {
  const [games, setGames] = useState<Game[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchGames = async () => {
    const data = await getGames();
    setGames(data);
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleAddGame = async () => {
    if (!name || !email) return;
    const newGame = await addGame(name, email);
    setGames([...games, newGame]);
    setName("");
    setEmail("");
  };

  return (
    <div>
      <h2>Games</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={handleAddGame}>Add Game</button>
      <ul>
        {games.map(g => (
          <li key={g.id}>
            {g.name} ({g.email})
            <button onClick={() => deleteGame(g.id).then(() => fetchGames())}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
