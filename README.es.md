# ARA 1049 — Laboratorio de Agua Potable

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Simule el tratamiento antes de tocar la planta.

## Qué hace

Simula una corrida de tratamiento: la turbidez decae exponencialmente con la dosis de cloro y la corrección de pH, el cloro libre residual decae con el tiempo de contacto y el resultado se compara con bandas objetivo simples (turbidez final ≤ 5 NTU, residual 0,2–2,0 mg/L). El héroe es la curva viva de turbidez/cloro.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Demo determinista

```text
42 NTU + 1.8 mg/L chlorine, pH 7.2, 60 min
turbidity 42 → 1.53 NTU · residual chlorine ~0.88 mg/L · within target bands
```

## Cómo ejecutar

```sh
./bin/ara1049 demo
./bin/ara1049 simular exemplo/entrada.json
./bin/ara1049 grafico assets/grafico.svg
./bin/ara1049 serve   # http://127.0.0.1:10490
./bin/ara1049 --version
```

La interfaz web es completa en inglés, portugués y español (selector EN/PT/ES, preferencia guardada en localStorage, inglés por defecto).

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1049","porta":10490}`
- `GET /api/demo`
- `POST /api/simulate` with the JSON shape of `exemplo/entrada.json`

## Pruebas

```sh
make check
```

Verificación en carpeta limpia: copie la carpeta a otro lugar y ejecute `make check` (pruebas, diff del gráfico, demo y comando principal en el ejemplo). Tests also cover the three UI languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidad

Local y privado: escucha solo en `127.0.0.1`, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias. Los datos de la demo son ficticios y fijos.

## Límites honestos

Modelo educativo simplificado, con constantes de decaimiento fijas: el tratamiento real depende de la química del agua cruda, la temperatura y la operación. No certifica potabilidad ni sustituye el análisis de laboratorio, al operador o las normas oficiales.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
