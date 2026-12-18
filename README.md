# AI Adoption Navigator 2.1

Suomenkielinen kartoitustyökalu pienen tilitoimiston ensimmäiseen tekoälykeskusteluun. Sovellus kysyy arjen työstä,
pisteyttää neljä haastetta avoimilla perusteilla, tarkistaa valmiuden ja tietosuojan ja kokoaa tuloksista
arviointiraportin sekä 30 päivän pilottisuunnitelman.

> **Riippumaton työnäyte.** Tekijä on Arnis Begaj. Työnäyte esittelee liiketoiminta-analyysin, tekoälyn käyttöönoton
> arvioinnin ja palvelumuotoilun osaamista. Business Helsinki, Helsingin kaupunki tai FAIR ei ole tilannut, tarkistanut
> tai hyväksynyt sitä. Esimerkkitilit Oy ja sen vastaukset on keksitty. Kaikki havainnot ovat alustavia hypoteeseja,
> jotka on varmistettava asiakkaan kanssa.

Valmis [arviointiraportti (PDF)](arviointiraportti.pdf) näyttää, millaisen asiakirjan sovellus tuottaa.

## Käyttöönotto

Tarvitset Node.js:n version 22.12 tai uudemman.

```sh
cd lahdekoodi
npm install
npm run dev      # kehityspalvelin
npm test         # kaikki testit
npm run build    # tyyppitarkistus ja yksi itsenäinen dist/index.html
```

Valmis sovellus on tämän repon päätasolla tiedostossa `index.html`. Se avautuu suoraan levyltä, ja sen voi julkaista millä tahansa staattisella palvelimella.

## Rakenne

```
index.html               Valmis sovellus
arviointiraportti.pdf    Esimerkkiraportti
lahdekoodi/
  src/
    domain/          Säännöt ja sisältö ilman Reactia
      criteria.ts      Pisteytyksen painot, tasot ja raja-arvot
      scoring.ts       Pisteet, tilat ja järjestys
      sensitivity.ts   Suojaustarve, tietojen käyttösäännöt ja vastuut
      readiness.ts     Valmiuden osa-alueet ja vaiheet
      feasibility.ts   Tekninen toteutettavuus
      challenges.ts    Kysymykset, työnkulut, hypoteesit, hyödyt ja riskit
      roadmap.ts       30 päivän pilottisuunnitelma
      fair.ts          FAIRin julkaisemat palvelut lähteineen
      journey.ts       Asiakaspolku ja omat ehdotukset
      report.ts        Arviointiraportin sisältö
      summary.ts       Raportti Markdown-muodossa
      sources.ts       Sääntelytiedon lähteet
      cases.ts         Kuvitteellinen esimerkkiyritys ja tyhjä lomake
    state/           Tallennus, version 1 vastausten siirto ja reititys
    components/      Pistelaskelma, kysymykset ja taulukot
    views/           Yksi tiedosto sivua kohden
    styles/          Perustyylit, asettelu ja tulostus
  tests/
    domain.test.ts          Version 1 testit muuttumattomina
    localization.test.tsx   Suomennos ja vanhojen vastausten siirto
    journey.test.tsx        Asiakaspolku, raportti, tietosuoja ja menetelmäsivu
```

## Pisteytysmalli

Malli on tätä työnäytettä varten laadittu **käsitteellinen viitekehys, ei FAIRin virallinen arviointimenetelmä**.

| Peruste | Paino | Enintään |
| --- | --- | --- |
| Haitan toistuvuus | 10 | 40 |
| Tapausten samankaltaisuus | 6 | 24 |
| Lähtötietojen käytettävyys | 5 | 20 |
| Tuloksen tarkistettavuus | 4 | 16 |

Vastaukset annetaan tasoilla 0–4. Raja-arvot ovat 40 ja 60 pistettä. Kaikki tasot, esteet, vähimmäisvaatimukset ja
järjestyssäännöt ovat sovelluksen Menetelmä-sivulla, joka lukee ne suoraan koodista. Testi varmistaa, että jokainen
peruste ja raja-arvo näkyy sivulla.

## Ratkaisuja

- **FAIRin tiedot ja omat ehdotukset ovat erillään.** `fair.ts` sisältää vain julkaistua tietoa lähteineen, `journey.ts` vain
  omia ehdotuksia. FAIR ei julkaise vaiheittaista asiakaspolkua, joten viiden vaiheen jäsennys on oma ja merkitty sellaiseksi.
- **Hintoja ja kestoja ei ole mukana.** FAIRin sivut ilmoittavat osasta palveluja eri lukuja.
- **Asiakastietoa ei syötetä julkisiin tekoälypalveluihin.** Sääntö toistuu riskeissä, raportissa ja pilottisuunnitelmassa.
- **Hyödyt kuvataan laadullisesti.** Vertailukohta on toimiston oma lähtötaso.
- **Sovelluksessa ei ole tekoälyä eikä taustajärjestelmää.** Samat vastaukset antavat aina saman tuloksen.

## Tekoälyn käyttö ja tekijän rooli

Arnis Begaj valitsi aiheen, määritti vaatimukset, ohjasi työtä palautteella ja vastaa työnäytteestä. Anthropicin
Claude-tekoälyavustaja kirjoitti ohjeiden pohjalta koodin, testit ja tekstit, haki FAIRin julkiset tiedot ja ehdotti
pisteytyksen painot. Työssä ei käytetty oikeita asiakastietoja. Tarkempi kuvaus on sovelluksen Työnäyte-sivulla.

## Rajoitukset

Painot ja raja-arvot ovat harkinnanvaraisia arvioita, eikä niitä ole kokeiltu oikeilla yrityksillä. Sääntelytiedot ovat yleisiä,
eivät oikeudellista neuvontaa. FAIRin tiedot on luettu 18.12.2026, ja ne on varmistettava FAIRilta.

Vastaukset tallentuvat selaimen paikalliseen muistiin. Älä syötä sovellukseen oikeita asiakastietoja.

Kirjasin on Schibsted Grotesk (SIL Open Font License), ja se sisältyy sovellukseen.
