# ARA 1657 — Simulador de Epidemiología

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1657 logo">

> Curva la curva SIR y mira cómo se mueve el pico.

## Qué hace

Simulador de Epidemiología es un agente TypeScript local y privado (infection curve waves, acento #facc15), con interfaz completa EN/PT/ES (inglés por defecto, preferencia guardada), API JSON y CLI. Cero dependencias, solo biblioteca estándar, sin red externa, sin telemetría.

## Demostración

```bash
./bin/ara1657 demo
./bin/ara1657 simulate exemplo/sir.json
```

Input (`exemplo/sir.json`):

```json
{
  "population": 100000,
  "initial_infected": 100,
  "beta": 0.3,
  "gamma": 0.1,
  "days": 160
}
```

Output:

```json
{
  "population": 100000,
  "beta": 0.3,
  "gamma": 0.1,
  "days": 160,
  "r0": 3,
  "peak_infected": 30371,
  "peak_day": 39,
  "final_susceptible": 5794,
  "final_infected": 3,
  "final_recovered": 94204,
  "attack_rate_percent": 94.2,
  "curve": [
    {
      "day": 0,
      "infected": 100
    },
    {
      "day": 10,
      "infected": 696
    },
    {
      "day": 20,
      "infected": 4496
    },
    {
      "day": 30,
      "infected": 19445
    },
    {
      "day": 40,
      "infected": 30233
    },
    {
      "day": 50,
      "infected": 20471
    },
    {
      "day": 60,
      "infected": 10312
    },
    {
      "day": 70,
      "infected": 4734
    },
    {
      "day": 80,
      "infected": 2102
    },
    {
      "day": 90,
      "infected": 921
    },
    {
      "day": 100,
      "infected": 401
    },
    {
      "day": 110,
      "infected": 174
    },
    {
      "day": 120,
      "infected": 76
    },
    {
      "day": 130,
      "infected": 33
    },
    {
      "day": 140,
      "infected": 14
    },
    {
      "day": 150,
      "infected": 6
    },
    {
      "day": 160,
      "infected": 3
    }
  ]
}
```

![Captura](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1657 serve        # http://127.0.0.1:16570
./bin/ara1657 --version
./bin/ara1657 grafico assets/grafico.svg
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1657","porta":16570}`
- `GET /api/demo` → deterministic offline demo result
- `POST /api/simulate` → JSON body like `exemplo/sir.json`, returns the analysis

## Pruebas

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacidad

Todo funciona en tu máquina en 127.0.0.1:16570. Ningún dato sale del dispositivo; la demostración usa datos ficticios fijos y funciona totalmente sin conexión.

## Límites honestos

Modelo SIR simplificado de mezcla homogénea: sin estructura de edad, cambio de conducta, pérdida de inmunidad ni retrasos de notificación. No sustituye a las autoridades de salud pública ni la previsión epidemiológica.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
