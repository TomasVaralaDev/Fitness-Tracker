# Fitness Tracker API

**Kurssi:** TTC8430 Web-palvelinohjelmointi  
**Tekijät:** Tomas Varala, ad1140
**Päivämäärä:** (29.4)

---

## Kuvaus

Fitness Tracker API on liikuntasuoritusten hallintasovellus, jossa käyttäjät voivat rekisteröityä (tämä tapahtuu backend, jutut löytyy screenshots kansiosta), kirjautua sisään, lisätä, muokata ja poistaa liikuntasuorituksia (laji, aika, matka, kalorit).  
Sovellus tarjoaa myös viikko- ja kuukausikohtaiset yhteenvedot sekä datan visualisoinnin Chart.js:llä.

---

## Käytetyt teknologiat

- Node.js + Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- TailwindCSS (frontend-tyyli)
- Chart.js (datan visualisointi)

---

## API-reitit

| Metodi | Polku | Kuvaus |
|:---|:---|:---|
| POST | `/api/auth/register` | Rekisteröi uusi käyttäjä |
| POST | `/api/auth/login` | Kirjaudu sisään ja saa token |
| GET | `/api/workouts/` | Hae kaikki käyttäjän suoritukset |
| POST | `/api/workouts/` | Lisää uusi suoritus |
| PUT | `/api/workouts/:id` | Päivitä olemassa oleva suoritus |
| DELETE | `/api/workouts/:id` | Poista suoritus |
| GET | `/api/workouts/summary` | Hae viikko- ja kuukausiyhteenveto |

---

## Asennus

npm install

Luo .env-tiedosto:

npm run dev


## Visualisointi

- Chart.js:llä piirretään pylväsdiagrammi viikko- ja kuukausikohtaisesta suoritustiedosta:

    - Minuutit

    - Kilometrit

    - Kalorit

Kaavio päivittyy automaattisesti uuden suorituksen lisäämisen tai muokkaamisen jälkeen.

## Käytetty aika ja työnjako

- Työ tehty parityönä

- Arvioitu käytetty aika: n. 25–30 tuntia.

- Työn jakautuminen:
    - Backend-suunnittelu ja toteutus (~15h)
    - Frontend ja integraatio (~8h)
    - Dokumentointi ja viimeistely (~2-3h)

## Itsearviointi

Onnistumisia:

- Rakenteellinen ja siisti backend toteutettu.

- Toimiva JWT-autentikointi ja käyttöliittymän pysyvä kirjautuminen (localStorage).

- Chart.js-visualisointi tuo lisäarvoa projektiin.

Kehitettävää:

- Frontendiä voisi parantaa lisäämällä vielä ilmoitusbannerit onnistuneille operaatioille.

- Responsiivisuutta mobiililaitteille voisi hioa.

Piste-ehdotus:

25-30 / 30 pistettä