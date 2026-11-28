// Carte d'un seul contact : les infos arrivent par les props
function UserCard({ name, email, phone, city, company, id }) {
  // Initiales du nom pour l'avatar (ex : "Leanne Graham" -> "LG")
  const initials = name
    .split(" ")
    .filter((word) => /^[A-Za-z]/.test(word)) // ignore "Mrs." "Mr."
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  return (
    <article className="user-card">
      <div className={`avatar color-${id % 6}`}>{initials}</div>

      <h3>{name}</h3>
      <span className="company">🏢 {company}</span>

      <ul className="infos">
        <li>
          <span className="icon">✉️</span>
          <a href={`mailto:${email}`}>{email}</a>
        </li>
        <li>
          <span className="icon">📞</span>
          <span>{phone}</span>
        </li>
        <li>
          <span className="icon">📍</span>
          <span>{city}</span>
        </li>
      </ul>
    </article>
  );
}

export default UserCard;