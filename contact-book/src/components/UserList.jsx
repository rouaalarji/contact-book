import { useState, useEffect } from "react";
import axios from "axios";
import UserCard from "./UserCard";

const API_URL = "https://jsonplaceholder.typicode.com/users";

function UserList() {
  // 4. état users : tableau vide au départ
  const [users, setUsers] = useState([]);
  // 9. état de chargement
  const [loading, setLoading] = useState(true);
  // 10. état d'erreur
  const [error, setError] = useState(null);
  // 11. texte de la recherche
  const [search, setSearch] = useState("");
  // pour le bouton "Réessayer"
  const [retry, setRetry] = useState(0);

  // 5. useEffect : la requête GET part au premier affichage
  useEffect(() => {
    setLoading(true);
    setError(null);

    // 6. Axios : les données sont dans response.data
    axios
      .get(API_URL)
      .then((response) => {
        setUsers(response.data);
      })
      .catch(() => {
        setError("Les contacts n'ont pas pu être récupérés.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [retry]);

  // 11. filtrer les contacts par nom
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // 9. pendant le chargement
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner"></div>
        <p>Chargement des contacts…</p>
      </div>
    );
  }

  // 10. si la requête échoue
  if (error) {
    return (
      <div className="state-box error">
        <div className="state-icon">⚠️</div>
        <p>{error}</p>
        <button className="btn" onClick={() => setRetry(retry + 1)}>
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Rechercher un contact par nom..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {/* 12. nombre total de contacts */}
        <div className="count">
          <strong>{users.length}</strong> contacts
          {search && <span> · {filteredUsers.length} trouvé(s)</span>}
        </div>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="empty">Aucun contact ne correspond à « {search} ».</p>
      ) : (
        <div className="user-list">
          {/* 7. map() pour afficher chaque utilisateur */}
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              id={user.id}
              name={user.name}
              email={user.email}
              phone={user.phone}
              city={user.address.city}
              company={user.company.name}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default UserList;