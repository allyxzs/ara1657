# ARA 1657 — Simulador de Epidemiologia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1657 logo">

> Curve a curva SIR e veja o pico se mover.

## O que faz

Simulador de Epidemiologia é um agente TypeScript local e privado (infection curve waves, acento #facc15), com interface completa EN/PT/ES (inglês padrão, preferência salva), API JSON e CLI. Zero dependências, só biblioteca padrão, sem rede externa, sem telemetria.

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

![Print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacidade

Tudo roda na sua máquina em 127.0.0.1:16570. Nenhum dado sai do dispositivo; a demo usa dados fictícios fixos e funciona totalmente offline.

## Limites honestos

Modelo SIR simplificado de mistura homogênea: sem estrutura etária, mudança de comportamento, perda de imunidade ou atrasos de notificação. Não substitui autoridades de saúde pública nem previsão epidemiológica.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
