# GraphQL User API

Jednostavan GraphQL API za upravljanje korisnicima (registracija i dohvatanje liste korisnika), urađen sa Apollo Server-om.

## Tehnologije korišćene

- **Node.js** — runtime okruženje
- **Apollo Server** (`@apollo/server`) — GraphQL server
- **GraphQL** — jezik za definisanje šeme i upite
- **better-sqlite3** — SQLite baza podataka za skladištenje korisnika
- **validator** — validacija email adrese

## Funkcionalnosti

- `users(name, email)` — vraća listu korisnika, filtriranu po imenu i/ili emailu (delimično poklapanje)
- `addUser(name, email)` — dodaje novog korisnika (uz validaciju email formata i provere duplikata)
- `deleteUser(id)` — briše korisnika po ID-ju, vraća `true`/`false` u zavisnosti da li je korisnik postojao

## Uputstvo za pokretanje

1. Instaliraj zavisnosti:
   ```
   npm install
   ```
2. Pokreni server:
   ```
   node server.js
   ```
3. Server će biti dostupan na `http://localhost:4000`. Otvori taj link u browseru — otvoriće se **Apollo Sandbox** gde možeš testirati upite i mutacije.

## Primeri upita

**Dodavanje korisnika:**
```graphql
mutation {
  addUser(name: "Marko", email: "marko@gmail.com") {
    id
    name
    email
  }
}
```

**Dohvatanje svih korisnika:**
```graphql
query {
  users {
    id
    name
    email
  }
}
```

**Filtriranje korisnika:**
```graphql
query {
  users(name: "mar") {
    id
    name
    email
  }
}
```

**Brisanje korisnika:**
```graphql
mutation {
  deleteUser(id: "1")
}
```