# Introduction

Clovolio is a net worth tracker built around goals. You set **floors** (amounts your money must never go below) and **targets** (amounts you want to reach), record your balances once a month in a short **check-in**, and Clovolio tells you whether every goal is still safe.

It is free and open source, you can host it yourself, and it works in English and Bahasa Indonesia.

![The Goals page: liquid net worth, illiquid assets, and cards for each floor and target](/assets/docs/goals.png "The Goals page. All screenshots use made-up demo data.")

## Who it is for

Clovolio suits you if you:

- keep an emergency fund, a house fund or a school fund that must stay safe while you invest the rest;
- hold rupiah, dollars, gold, stablecoins and bitcoin side by side;
- prefer a monthly check-in to logging every transaction;
- want your household to see how things stand, without sharing every amount;
- are tired of updating a wealth spreadsheet by hand.

It is not a budgeting app and not a trading journal. It does not connect to your bank or exchange, and it does not calculate investment returns.

## The main ideas

| Idea | What it means |
| --- | --- |
| Platform | Where money sits: a bank, a broker, an exchange, a wallet, or cash at home. |
| Holding | One balance on a platform, in its own unit (IDR, USD, BTC, PAXG, grams of gold). |
| Asset class | Cash, bonds, stocks, gold, stablecoins, crypto or receivables. Goals count money by class. |
| Floor | An amount a class must never go below, such as "cash never below Rp 40M". |
| Target | An amount to reach, such as "0.05 BTC by 2028". |
| Check-in | Once a month you enter each balance; Clovolio converts, compares with your goals and freezes the month. |
| Realign | When a floor breaks, you choose a plan to get back above it and write a short note. |
| Illiquid asset | Something you own but can't spend soon, such as a house or a car. Shown on the timeline, never counted by goals. |

## How a month goes

1. On the 1st, Clovolio reminds you to check in.
2. You open **Check-in**. Last month's numbers are already there; change only what moved.
3. **Review** shows totals, every goal's state and where new money came from.
4. If a floor broke, you **realign** it before saving.
5. **Save** freezes the month with the rates it used, so later prices never rewrite your history.

## Where to go next

- [Installation](/docs/installation/): run Clovolio with Docker.
- [First steps](/docs/first-steps/): set up platforms, holdings and your first goals.
- [Goals and check-ins](/docs/goals-and-check-ins/): status words, realigning and checking a buy.
