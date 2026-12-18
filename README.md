# ARA 1657 — Epidemiology Simulator

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1657 logo">

> Bend the SIR curve and watch the peak move.

## What it does

Epidemiology Simulator is a local-first TypeScript agent for SIR epidemic simulation. It serves a dark premium dashboard (infection curve waves, accent #facc15) with a complete EN/PT/ES interface (English by default, preference saved), a JSON API and a CLI. Zero dependencies, standard library only, no external network, no telemetry.

## Demo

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

![Screenshot](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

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

## Tests

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacy

Everything runs on your machine at 127.0.0.1:16570. No data leaves the device; the demo uses fixed fictional data and works fully offline.

## Honest limits

Homogeneous-mixing SIR toy model: no age structure, behavior change, waning immunity or reporting delays. It does not replace public-health authorities or epidemiological forecasting.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
