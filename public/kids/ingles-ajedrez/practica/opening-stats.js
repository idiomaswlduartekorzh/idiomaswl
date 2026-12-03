// Aggregate reply counts from the Lichess Open Database (CC0).
// https://database.lichess.org/standard/lichess_db_standard_rated_2026-11.pgn.zst
// First 50,000 rated blitz or rapid games in file order with at least two
// recorded plies and both ratings between 1000 and 1799. PGN timestamps
// span 2026-11-01 00:00:05 to 01:52:00 UTC.
// Each position counts replies after its exact move order.
export const PUBLIC_OPENING_SAMPLE = {
  source: 'Lichess',
  label: 'Lichess sample',
  period: 'Nov 1, 2026 · 00:00–01:52 UTC · rated blitz/rapid · both rated 1000–1799',
  games: 50_000,
  positions: {
    'e4': {
      total: 30852,
      moves: {
        e5: 13962, c5: 4343, d5: 3265, c6: 2705, e6: 2619,
        d6: 1188, g6: 883, b6: 627, Nc6: 516, Nf6: 378,
        a6: 88, g5: 66, f5: 61, a5: 47, h5: 35,
        f6: 29, b5: 16, h6: 15, Nh6: 8, Na6: 1,
      },
    },
    'e4 e5 Nf3': {
      total: 8721,
      moves: {
        Nc6: 5579, d6: 1464, Nf6: 834, Bc5: 242, Qf6: 174,
        d5: 140, f6: 85, f5: 55, Bd6: 45, Qe7: 28,
        c5: 16, c6: 16, b6: 10, g6: 9, a6: 6,
        Bb4: 5, h6: 5, Be7: 2, Qh4: 2, a5: 1,
        b5: 1, h5: 1, Ne7: 1,
      },
    },
    'e4 e5 Nf3 Nc6 Bc4': {
      total: 2361,
      moves: {
        Nf6: 790, Bc5: 659, h6: 402, d6: 165, Nd4: 70,
        Be7: 61, f5: 58, f6: 30, a6: 25, Qf6: 21,
        g6: 18, Bb4: 12, Nh6: 12, Na5: 8, b6: 7,
        d5: 6, Nge7: 6, Bd6: 4, b5: 3, h5: 2,
        Qe7: 2,
      },
    },
    'e4 e5 Nf3 Nf6 Bc4': {
      total: 159,
      moves: {
        Nxe4: 45, Bc5: 40, Nc6: 36, d6: 12, d5: 9,
        c6: 7, h6: 6, b5: 2, Bd6: 1, Qe7: 1,
      },
    },
    'e4 d5 exd5': {
      total: 2177,
      moves: {
        Qxd5: 1483, Nf6: 490, c6: 90, e6: 73, e5: 14,
        Bf5: 10, Nc6: 6, Qd6: 5, a5: 1, b6: 1,
        Bg4: 1, c5: 1, Kd7: 1, Nd7: 1,
      },
    },
    'e4 d5 exd5 Qxd5 Nc3': {
      total: 1113,
      moves: {
        Qa5: 386, Qd8: 375, 'Qe6+': 174, 'Qe5+': 95, Qd6: 44,
        Qc5: 9, Qd7: 7, Qc6: 6, Qd4: 6, Qf5: 3,
        Qb5: 2, e5: 1, e6: 1, Nc6: 1, Nf6: 1,
        Qg5: 1, Qh5: 1,
      },
    },
    'e4 c6': {
      total: 2703,
      moves: {
        d4: 1087, Nf3: 834, Bc4: 239, Nc3: 180, f4: 111,
        d3: 68, e5: 40, c4: 38, c3: 21, Qf3: 21,
        Qh5: 15, b3: 9, g3: 8, a3: 7, Be2: 4,
        f3: 4, h3: 4, Ne2: 4, a4: 3, Bd3: 3,
        b4: 1, h4: 1, Qe2: 1,
      },
    },
    'e4 c6 d4 d5': {
      total: 1007,
      moves: {
        e5: 480, exd5: 275, Nc3: 165, Nd2: 34, f3: 31,
        Bd3: 10, Nf3: 6, c3: 3, Be3: 1, f4: 1,
        Qf3: 1,
      },
    },
    'e4 c5 Nf3': {
      total: 2092,
      moves: {
        Nc6: 993, d6: 539, e6: 344, g6: 108, a6: 54,
        d5: 15, b6: 11, Nf6: 11, e5: 7, h6: 3,
        f6: 2, Qb6: 2, Qc7: 2, a5: 1,
      },
    },
  },
};
