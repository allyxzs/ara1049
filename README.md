# ARA 1049 — Drinking Water Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Simulate treatment before you touch the plant.

## What it does

Simulates a treatment run: turbidity decays exponentially with chlorine dose and pH correction, free chlorine residual decays over contact time, and the result is checked against simple target bands (final turbidity ≤ 5 NTU, residual 0.2–2.0 mg/L). The hero is the live turbidity/chlorine curve.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Deterministic demo

```text
42 NTU + 1.8 mg/L chlorine, pH 7.2, 60 min
turbidity 42 → 1.53 NTU · residual chlorine ~0.88 mg/L · within target bands
```

## Run

```sh
./bin/ara1049 demo
./bin/ara1049 simular exemplo/entrada.json
./bin/ara1049 grafico assets/grafico.svg
./bin/ara1049 serve   # http://127.0.0.1:10490
./bin/ara1049 --version
```

The web interface is complete in English, Portuguese and Spanish (EN/PT/ES selector, preference saved in localStorage, English by default).

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara1049","porta":10490}`
- `GET /api/demo`
- `POST /api/simulate` with the JSON shape of `exemplo/entrada.json`

## Tests

```sh
make check
```

Clean-room check: copy the folder elsewhere and run `make check` (tests, chart diff, demo and the main command on the example). Tests also cover the three UI languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacy

Local and private: binds only to `127.0.0.1`, no external network, no CDN, no telemetry, standard library only, zero dependencies. Demo data is fictional and fixed.

## Honest limits

A simplified educational model with fixed decay constants — real treatment depends on raw-water chemistry, temperature and plant operation. It does not certify potability and does not replace laboratory analysis, the operator or official standards.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
