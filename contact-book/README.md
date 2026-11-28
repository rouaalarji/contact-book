#  ContactBook

Application React qui affiche un répertoire de contacts récupérés depuis l'API
[JSONPlaceholder](https://jsonplaceholder.typicode.com/users) avec **Axios**.


## ✨ Fonctionnalités

- Récupération des utilisateurs avec Axios (`useEffect` + `useState`)
- Affichage de chaque contact : nom, e-mail, téléphone, ville, entreprise
- Message « Chargement des contacts… » pendant la requête
- Message d'erreur (et bouton Réessayer) si la requête échoue
- Recherche des contacts par nom
- Nombre total de contacts affiché
- Design moderne et adapté au téléphone

## 📁 Structure

```
src/
├── components/
│   ├── UserList.jsx   # Requête Axios, états, recherche, map()
│   └── UserCard.jsx   # Carte d'un contact (props)
├── App.jsx
├── App.css
└── main.jsx
```

##  Lancement

```bash
npm install
npm install axios
npm run dev
```