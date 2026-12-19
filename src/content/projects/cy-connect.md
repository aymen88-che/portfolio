---
title: CY-Connect
summary: A two-player Connect-5 game for the terminal, with gravity, board rotations and save files.
order: 2
tech: [C, Make]
repo: https://github.com/Mustapha-Matrab/Projet-Info-MI-5-B
team: Team project
period: May 2026
visual: board
image: /projects/cy-connect.jpg
imageAlt: Glowing neon game board of crosses and circles with a winning line of circles
---

## The game

CY-Connect is a terminal game inspired by Connect 5. Two players drop pieces into a board; pieces fall under gravity, and a player can rotate part of the board instead of playing a piece — which can reshuffle the whole position.

## Features

- Dynamic board allocation and piece gravity.
- Rotation of a square region of the board around a pivot, followed by gravity.
- Win detection in every direction.
- Save and load a game in progress.
- Player names and coloured pieces with ANSI escape codes.
- Secure integer input in every menu.

## Code structure

| File | Responsibility |
|---|---|
| `board.c` | Allocation, initialisation, drop and gravity |
| `game.c` | Game loop, rotations, win detection |
| `save.c` | Save and load system |
| `ui.c` | Terminal display and colours |
| `input.c` | Secure input |

## Run it

```bash
git clone https://github.com/Mustapha-Matrab/Projet-Info-MI-5-B.git
cd Projet-Info-MI-5-B
make run
```

Developed on macOS. Run it in a real terminal to see the colours.
