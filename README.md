# SO Infra Oy

Yrityssivusto SO Infra Oy:lle: sähköverkostorakentaminen ja maanrakennus Taivalkoskelta.

Sivusto on tarkoitettu ajettavaksi Veikan kotipalvelimella ja avattavaksi **Tailscale-tailnetissä** suoraan osoitteesta `http://<tailscale-ip>:9012`. `tailscale serve` on valinnainen HTTPS-vaihtoehto. Sitä ei julkaista julkiseen internetiin eikä Tailscale Funnelilla.

## Teknologiapino

- Vite + React + TypeScript
- Tailwind CSS
- Lucide Icons (`lucide-react`)
- Docker Compose + Nginx (SPA-fallback)

## Paikallinen kehitys

```bash
npm install
npm run dev
```

Kehityspalvelin käynnistyy osoitteeseen [http://localhost:5173](http://localhost:5173).

Tuotantokäännös ja tyyppitarkistus:

```bash
npm run typecheck
npm run build
npm run preview
```

## Docker Compose -käyttöönotto

Kontti sidotaan kaikkiin rajapintoihin portissa `9012`. Portit `4410`, `4412`, `5183` ja `8088` on jätetty vapaiksi, koska ne ovat jo käytössä kotipalvelimella.

```bash
docker compose up -d --build
```

Tarkista, että sivu vastaa paikallisesti:

```bash
curl -I http://127.0.0.1:9012
```

Tailnet-laitteilla sivusto aukeaa suoraan osoitteessa:

```text
http://<tailscale-ip>:9012
```

Pysäytä palvelu:

```bash
docker compose down
```

## Tailscale Serve (valinnainen HTTPS)

Jos haluat HTTPS:n, julkaise sivusto sisäisesti tailnetiin HTTPS-portissa 9012. Älä käytä `tailscale funnel` -komentoa.

```bash
sudo tailscale serve --bg --https=9012 http://127.0.0.1:9012
```

Tarkista tila:

```bash
tailscale serve status
```

Sivusto näkyy tällöin tailnet-laitteille osoitteessa:

```text
https://<palvelimen-tailnet-nimi>:9012
```

Sammuta Serve tältä HTTPS-portilta:

```bash
sudo tailscale serve --https=9012 off
```

Jos haluat poistaa kaikki Serve-julkaisut kerralla:

```bash
sudo tailscale serve reset
```

## Työmaakuvien lisääminen myöhemmin

Sivulla on viisi jäsenneltyä kuvapaikkaa. Kun oikeat kuvat ovat valmiina, tallenna ne kansioon `public/photos/` täsmälleen näillä tiedostonimillä:

| Tiedosto | Kuvateksti |
| --- | --- |
| `01-volvo-ecr235dl-kaapeliauraus.jpg` | Volvo ECR235DL kaapeliauraustöissä |
| `02-scania-p420-goldhofer.jpg` | Scania P420 ja Goldhofer-lavetti |
| `03-kaapelointityomaa.jpg` | Kaapelointityömaa |
| `04-valmis-maanrakennuskohde.jpg` | Valmis maanrakennuskohde |
| `05-haastavat-maasto-olosuhteet.jpg` | Työskentelyä haastavissa maasto-olosuhteissa |

Suositus: vaakakuva, noin 1600×1200 px, JPG. Kun tiedosto on paikallaan, sivu näyttää kuvan automaattisesti kehyksen sisällä. Jos tiedosto puuttuu, näkyy tekninen paikkamerkki.

Docker-käyttöönotossa kuvat pitää olla mukana ennen käännöstä:

```bash
docker compose up -d --build
```

## Yhteystiedot

Puhelin, sähköposti ja Y-tunnus ovat toistaiseksi paikkamerkkejä (`[puhelinnumero]`, `[sähköpostiosoite]`, `[Y-tunnus]`). Päivitä ne tiedostoon `src/data/site.ts`.

Tarjouslomake on selainpohjainen mockup: lähetys näyttää vahvistuksen, mutta viestiä ei lähetetä palvelimelle.

## Sivut

- `/` Etusivu
- `/palvelut` Palvelut
- `/kalusto` Kalusto
- `/yritys` Yritys
- `/referenssit` Referenssit
- `/yhteystiedot` Yhteystiedot ja tarjouslomake
