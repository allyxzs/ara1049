# ARA 1049 — Laboratório de Água Potável

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Simule o tratamento antes de mexer na estação.

## O que faz

Simula uma corrida de tratamento: a turbidez decai exponencialmente com a dose de cloro e a correção de pH, o cloro livre residual decai com o tempo de contato e o resultado é conferido em faixas-alvo simples (turbidez final ≤ 5 NTU, residual 0,2–2,0 mg/L). O herói é a curva viva de turbidez/cloro.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Demo determinística

```text
42 NTU + 1.8 mg/L chlorine, pH 7.2, 60 min
turbidity 42 → 1.53 NTU · residual chlorine ~0.88 mg/L · within target bands
```

## Como rodar

```sh
./bin/ara1049 demo
./bin/ara1049 simular exemplo/entrada.json
./bin/ara1049 grafico assets/grafico.svg
./bin/ara1049 serve   # http://127.0.0.1:10490
./bin/ara1049 --version
```

A interface web é completa em inglês, português e espanhol (seletor EN/PT/ES, preferência salva em localStorage, inglês padrão).

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1049","porta":10490}`
- `GET /api/demo`
- `POST /api/simulate` with the JSON shape of `exemplo/entrada.json`

## Testes

```sh
make check
```

Verificação em pasta limpa: copie a pasta para outro lugar e rode `make check` (testes, diff do gráfico, demo e comando principal no exemplo). Tests also cover the three UI languages (same i18n keys in EN/PT/ES, selector, saved preference) and the three linked READMEs.

## Privacidade

Local e privado: escuta só em `127.0.0.1`, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências. Os dados da demo são fictícios e fixos.

## Limites honestos

Modelo educacional simplificado, com constantes de decaimento fixas — o tratamento real depende da química da água bruta, da temperatura e da operação. Não certifica potabilidade e não substitui análise laboratorial, o operador ou normas oficiais.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
