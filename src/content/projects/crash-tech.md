---
title: Crash Tech
summary: A C program that explores twenty years of French road-accident data, choosing a different data structure for each question it answers.
order: 1
tech: [C, Data structures, AVL trees, Linked lists, Memory management, Make, Valgrind]
repo: https://github.com/ryderofblock/Projet-Crash-Tech--MI-2-K
team: Team of 2 — with Yasser Torkani
role: Lead author · 50 of 74 commits
period: Nov – Dec 2026
visual: terminal
image: /projects/crash-tech.jpg
imageAlt: An ambulance driving at speed through a city street
---

## The problem

The French road-safety observatory (ONISR) publishes one line per victim for every road accident between 2005 and 2024. Crash Tech reads that CSV file and answers three kinds of questions from the command line — each with the data structure that suits it best.

## Three questions, three structures

| Mode | Question | Structure |
|---|---|---|
| `YEAR_DATA` | How many accidents and victims in a given year, by severity? | Static array of 20 slots, one per year |
| `AGE_DATA` | How are victims distributed by age, role and gender? | Linked list, one node per age |
| `CRASH_DATA` | What exactly happened in accident *n*? | AVL tree of accidents → list of vehicles → list of victims |
| `PLACE_DU_MORT` *(bonus)* | What share of people killed sat in the front passenger seat? | Plain counters |

The AVL tree keeps lookups logarithmic even though accidents arrive in file order, which would turn a plain binary search tree into a linked list.

## Features

- Interactive menus with validated input — letters and out-of-range numbers are rejected and asked again.
- Age pyramid drawn in the terminal by 10-year bands, with percentages and filters by road-user type and gender.
- Strict CSV validation: wrong column count, non-numeric values or out-of-range years stop the program with the faulty line number.
- Handles blank lines and Windows line endings.
- Compiles with `-Wall -Wextra -std=c99` without warnings; all allocated memory is freed (checked with Valgrind).

## Sample output

```text
--- Accident 00000001 (2005) ---
  Vehicule A01 - trajet : Domicile - travail
     - Conducteur, 25 ans, homme : Indemne
  Vehicule B01 - trajet : Loisirs
     - Conducteur, 30 ans, femme : Blesse grave
     - Passager, 28 ans, femme : Blesse leger
```

## Run it

```bash
git clone https://github.com/ryderofblock/Projet-Crash-Tech--MI-2-K.git
cd Projet-Crash-Tech--MI-2-K
make
./crashTech CRASH_DATA data.csv
```

## Known limits

- `YEAR_DATA` assumes victims of the same accident are on consecutive lines, as in the provided file.
- `CRASH_DATA` loads the whole file at start-up (about one second on the full dataset).
