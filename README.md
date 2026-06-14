# Growth Ops Dashboard

Dashboard analitico para conectar midia paga, funil comercial e receita em uma leitura unica de operacao.

Este repo e um case publico e sanitizado inspirado em rotinas reais de gestao de trafego, CRM e acompanhamento comercial. O objetivo e mostrar como eu penso produto, dados e desenvolvimento: nao apenas "tela bonita", mas decisao operacional.

## O que este projeto demonstra

- Modelagem de KPIs de marketing e vendas: CAC, ROAS, CPL, conversao e receita.
- Separacao entre dado bruto, regra de negocio e apresentacao.
- Dataset fake para nao expor clientes, contas de Ads ou planilhas reais.
- Codigo TypeScript testavel para transformar campanhas em metricas.
- Visao hibrida de Growth Engineer: entende anuncio, funil e sistema.

## Stack

- TypeScript
- Vitest
- Dados JSON fake
- Arquitetura pronta para plugar React/Next.js, API ou planilha

## Cenario

Um gestor ou time comercial precisa saber:

- quais campanhas trazem leads aproveitaveis;
- onde o funil perde eficiencia;
- qual canal gera receita com melhor margem;
- quais acoes precisam de ajuste rapido.

O projeto transforma uma lista de campanhas em metricas consolidadas por canal e por periodo.

## Rodando

```bash
npm install
npm test
```

## Exemplo de uso

```ts
import campaigns from './data/sample-campaigns.json';
import { summarizeGrowthOps } from './src/kpis';

const summary = summarizeGrowthOps(campaigns);
console.log(summary.overall.roas);
```

## Roadmap

- [ ] UI em Next.js com filtros por canal e periodo.
- [ ] Importador CSV para dados de Meta Ads/Google Ads.
- [ ] Persistencia em Supabase/Postgres.
- [ ] Alertas de queda de conversao por webhook.
- [ ] Painel executivo com insights automaticos.

