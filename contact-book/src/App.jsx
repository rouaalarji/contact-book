import UserList from "./components/UserList";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <span className="logo">
            📒 Contact<span>Book</span>
          </span>
          <span className="tagline">TP7 · Consommation d'une API</span>
        </div>
      </nav>

      <section className="hero">
        <h1>Ton répertoire de contacts</h1>
      </section>

      <main className="container">
        <UserList />
      </main>

      <footer className="footer">
        ContactBook · React + Axios · ISIMG 2026-2027
      </footer>
    </>
  );
}

export default App;