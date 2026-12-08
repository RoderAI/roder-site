export type Tier = "t1" | "t2" | "t3" | "t4";

export type MetricKey =
  | "A1/cold"
  | "A2/relaunch"
  | "A3/default-mode"
  | "A4/total"
  | "A8/p95"
  | "A11/open"
  | "A5/total"
  | "A6/front"
  | "A7/total-p95"
  | "A10/mb-per-thread"
  | "B1/total"
  | "B3/total";

export type MetricGroup = "Speed" | "Weight" | "Tokens";

export type MetricDef = {
  key: MetricKey;
  label: string;
  shortLabel: string;
  group: MetricGroup;
};

export type CellScore = {
  value: number;
  rank: number;
  tier: Tier;
};

export type AdeStanding = {
  id: string;
  name: string;
  stack: string;
  overallRank: number | null;
  measured: number;
  t1: number;
  t2: number;
  t3: number;
  t4: number;
  avgSpeedRank: number | null;
  avgWeightTokensRank: number | null;
  cells: Record<MetricKey, CellScore | null>;
};

export type ReferenceRow = {
  id: string;
  name: string;
  detail: string;
  values: Record<MetricKey, number>;
};

export const RODER_ADEMARK_VERSION = "v0.1.37";
export const RODER_CLI_ADEMARK_VERSION = "0.4.39";

export const ADEMARK_RELIABILITY = {
  b4InRequest: "6/6",
  b4Obeyed: "6/6",
  c3P95Ms: 9.28,
  c3Missed: 0,
  c4SettledMs: 205.38,
  c4RecoveryMs: 280.62,
  a9GhostProcesses: 0,
  a9GhostMb: 0,
  a11DomNodes: 363,
  a11ScrollDrops: 0,
} as const;

export const ADEMARK_METRICS: readonly MetricDef[] = [
  { key: "A1/cold", label: "Cold start", shortLabel: "Cold", group: "Speed" },
  { key: "A2/relaunch", label: "Relaunch", shortLabel: "Relaunch", group: "Speed" },
  { key: "A3/default-mode", label: "New thread", shortLabel: "New", group: "Speed" },
  { key: "A4/total", label: "First word", shortLabel: "1st word", group: "Speed" },
  { key: "A8/p95", label: "Typing lag", shortLabel: "Typing", group: "Speed" },
  { key: "A11/open", label: "Long thread", shortLabel: "Long 2K", group: "Speed" },
  { key: "A5/total", label: "At rest", shortLabel: "At rest", group: "Weight" },
  { key: "A6/front", label: "Idle CPU", shortLabel: "CPU", group: "Weight" },
  { key: "A7/total-p95", label: "Under load", shortLabel: "Load", group: "Weight" },
  { key: "A10/mb-per-thread", label: "Per thread", shortLabel: "/thread", group: "Weight" },
  { key: "B1/total", label: "Hello", shortLabel: "Hello", group: "Tokens" },
  { key: "B3/total", label: "Real prompt", shortLabel: "Prompt", group: "Tokens" },
];

export function formatMetric(key: MetricKey, value: number): string {
  switch (key) {
    case "A1/cold":
    case "A2/relaunch":
      return `${value.toFixed(2)}s`;
    case "A3/default-mode":
    case "A4/total":
    case "A8/p95":
    case "A11/open":
      return `${Math.round(value)}ms`;
    case "A5/total":
    case "A7/total-p95":
      return `${Math.round(value).toLocaleString("en-US")}MB`;
    case "A6/front":
      return `${value.toFixed(2)}%`;
    case "A10/mb-per-thread":
      return `${value.toFixed(1)}MB`;
    case "B1/total":
    case "B3/total":
      return `${(value / 1000).toFixed(1)}K`;
  }
}

export const ADEMARK_RAW_STANDINGS: readonly AdeStanding[] = [
  {
    "id": "roder-desktop",
    "name": "Roder Desktop",
    "runtime": "Electron + Rust",
    "measured": 12,
    "t1": 8,
    "t2": 4,
    "t3": 0,
    "t4": 0,
    "avgSpeedRank": 1.67,
    "avgWeightTokensRank": 2.17,
    "cells": {
      "A1/cold": {
        "rank": 1,
        "n": 15,
        "tier": "t1",
        "value": 0.58
      },
      "A2/relaunch": {
        "rank": 1,
        "n": 14,
        "tier": "t1",
        "value": 0.54
      },
      "A3/default-mode": {
        "rank": 1,
        "n": 12,
        "tier": "t1",
        "value": 46.2
      },
      "A4/total": {
        "rank": 5,
        "n": 14,
        "tier": "t2",
        "value": 296.46
      },
      "A8/p95": {
        "rank": 1,
        "n": 14,
        "tier": "t1",
        "value": 36.5
      },
      "A11/open": {
        "rank": 1,
        "n": 14,
        "tier": "t1",
        "value": 16.42
      },
      "A5/total": {
        "rank": 3,
        "n": 15,
        "tier": "t2",
        "value": 529.03
      },
      "A6/front": {
        "rank": 5,
        "n": 16,
        "tier": "t2",
        "value": 0.73
      },
      "A7/total-p95": {
        "rank": 2,
        "n": 13,
        "tier": "t2",
        "value": 962.09
      },
      "A10/mb-per-thread": {
        "rank": 1,
        "n": 14,
        "tier": "t1",
        "value": 2.56
      },
      "B1/total": {
        "rank": 1,
        "n": 15,
        "tier": "t1",
        "value": 6601
      },
      "B3/total": {
        "rank": 1,
        "n": 15,
        "tier": "t1",
        "value": 45198
      }
    },
    "values": {
      "A1/cold": 0.58,
      "A2/relaunch": 0.54,
      "A3/default-mode": 46.2,
      "A4/total": 296.46,
      "A8/p95": 36.5,
      "A11/open": 16.42,
      "A5/total": 529.03,
      "A6/front": 0.73,
      "A7/total-p95": 962.09,
      "A10/mb-per-thread": 2.56,
      "B1/total": 6601,
      "B3/total": 45198
    },
    "overallRank": 1
  },
  {
    "id": "super-engineering",
    "name": "super.engineering",
    "runtime": "Rust",
    "measured": 12,
    "t1": 3,
    "t2": 6,
    "t3": 3,
    "t4": 0,
    "avgSpeedRank": 3.67,
    "avgWeightTokensRank": 3.5,
    "cells": {
      "A1/cold": {
        "rank": 2,
        "n": 15,
        "tier": "t2",
        "value": 1.495965
      },
      "A2/relaunch": {
        "rank": 2,
        "n": 14,
        "tier": "t2",
        "value": 0.5667545
      },
      "A3/default-mode": {
        "rank": 6,
        "n": 12,
        "tier": "t3",
        "value": 236.044
      },
      "A4/total": {
        "rank": 4,
        "n": 14,
        "tier": "t2",
        "value": 287.4185
      },
      "A8/p95": {
        "rank": 6,
        "n": 14,
        "tier": "t3",
        "value": 69.738
      },
      "A11/open": {
        "rank": 2,
        "n": 14,
        "tier": "t2",
        "value": 59.063
      },
      "A5/total": {
        "rank": 1,
        "n": 15,
        "tier": "t1",
        "value": 118.942138671875
      },
      "A6/front": {
        "rank": 1,
        "n": 16,
        "tier": "t1",
        "value": 0.16258654124773544
      },
      "A7/total-p95": {
        "rank": 1,
        "n": 13,
        "tier": "t1",
        "value": 823.7614135742188
      },
      "A10/mb-per-thread": {
        "rank": 5,
        "n": 14,
        "tier": "t2",
        "value": 6.841914876302083
      },
      "B1/total": {
        "rank": 5,
        "n": 15,
        "tier": "t2",
        "value": 34532
      },
      "B3/total": {
        "rank": 8,
        "n": 15,
        "tier": "t3",
        "value": 111504
      }
    },
    "values": {
      "A1/cold": 1.495965,
      "A2/relaunch": 0.5667545,
      "A3/default-mode": 236.044,
      "A4/total": 287.4185,
      "A4/before-request": 102.67797949999999,
      "A4/on-screen": 182.5865205,
      "A5/app": 118.942138671875,
      "A5/main": 109.6121826171875,
      "A5/dedup": 119.192138671875,
      "A5/windowserver-delta": -0.515625,
      "A5/agents": 0,
      "A5/agent-count": 0,
      "A5/total": 118.942138671875,
      "A6/front": 0.16258654124773544,
      "A6/covered": 0.16164249677664755,
      "A6/front-wakeups": 13.37136395807167,
      "A6/covered-wakeups": 15.245884614746588,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 191.037841796875,
      "A7/agents-p95": 654.2178833007813,
      "A7/total-p95": 823.7614135742188,
      "A7/app-peak": 311.02655029296875,
      "A7/per-agent-p95": 130.84357666015626,
      "A7/agent-count": 5,
      "A8/p50": 62.757,
      "A8/p95": 69.738,
      "A8/max": 76.956,
      "A8/missed": 6,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 221.57086181640625,
      "A10/mb-per-thread": 6.841914876302083,
      "A10/lag-p95-20": 75.178,
      "A11/open": 59.063,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 66.667,
      "A11/switch": 77.7085,
      "B1/fresh-input": 2,
      "B1/cache-write": 5260,
      "B1/cache-read": 28323,
      "B1/output": 77,
      "B1/side-tokens": 870,
      "B1/usd": 0.0505266,
      "B2/system": 2787,
      "B2/tools": 17413,
      "B2/mcp-tools": 0,
      "B2/injected": 550,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 9221,
      "B3/cache-read": 97153,
      "B3/output": 2995,
      "B3/side-tokens": 2191,
      "B3/usd": 0.1529866,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": -50.36083984374999,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 0,
      "C3/longest-lock": 0,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 2,
      "C5/resumed": 1,
      "C5/manual-continue": 0,
      "C1/shipped": 5,
      "C1/time-to-green": 4.011721747916667,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 3406080,
      "C1/usd-total": 3.2466595,
      "B1/total": 34532,
      "B1/cache-write-runs": 5260,
      "B3/total": 111504,
      "B2/total": 20881
    },
    "overallRank": 2
  },
  {
    "id": "orca",
    "name": "Orca",
    "runtime": "Electron",
    "measured": 11,
    "t1": 1,
    "t2": 2,
    "t3": 3,
    "t4": 5,
    "avgSpeedRank": 6.4,
    "avgWeightTokensRank": 10,
    "cells": {
      "A1/cold": {
        "rank": 11,
        "n": 15,
        "tier": "t4",
        "value": 3.5860275
      },
      "A2/relaunch": {
        "rank": 8,
        "n": 14,
        "tier": "t3",
        "value": 1.9869080000000001
      },
      "A3/default-mode": null,
      "A4/total": {
        "rank": 1,
        "n": 14,
        "tier": "t1",
        "value": 243.63549999999998
      },
      "A8/p95": {
        "rank": 9,
        "n": 14,
        "tier": "t3",
        "value": 85.574
      },
      "A11/open": {
        "rank": 3,
        "n": 14,
        "tier": "t2",
        "value": 74.862
      },
      "A5/total": {
        "rank": 13,
        "n": 15,
        "tier": "t4",
        "value": 1646.8941040039062
      },
      "A6/front": {
        "rank": 6,
        "n": 16,
        "tier": "t2",
        "value": 0.7404501841906084
      },
      "A7/total-p95": {
        "rank": 10,
        "n": 13,
        "tier": "t4",
        "value": 2779.2895263671876
      },
      "A10/mb-per-thread": {
        "rank": 7,
        "n": 14,
        "tier": "t3",
        "value": 12.23717041015625
      },
      "B1/total": {
        "rank": 13,
        "n": 15,
        "tier": "t4",
        "value": 69867
      },
      "B3/total": {
        "rank": 11,
        "n": 15,
        "tier": "t4",
        "value": 151763
      }
    },
    "values": {
      "A1/cold": 3.5860275,
      "A2/relaunch": 1.9869080000000001,
      "A4/total": 243.63549999999998,
      "A4/before-request": 87.6473955,
      "A4/on-screen": 150.8755625,
      "A5/app": 703.082763671875,
      "A5/main": 232.49176025390625,
      "A5/dedup": 693.614013671875,
      "A5/windowserver-delta": 0,
      "A5/agents": 945.1090087890625,
      "A5/agent-count": 5,
      "A5/total": 1646.8941040039062,
      "A6/front": 0.7404501841906084,
      "A6/covered": 0.5300339718467971,
      "A6/front-wakeups": 35.41119011075793,
      "A6/covered-wakeups": 32.39893346797037,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 796.8974487304688,
      "A7/agents-p95": 1988.6475463867187,
      "A7/total-p95": 2779.2895263671876,
      "A7/app-peak": 1120.465087890625,
      "A7/per-agent-p95": 198.86475463867185,
      "A7/agent-count": 10,
      "A8/p50": 43.413,
      "A8/p95": 85.574,
      "A8/max": 739.21,
      "A8/missed": 4,
      "A9/no-sessions": 8325.524169921875,
      "A9/sessions-kept": 8383.285278320312,
      "A10/rest-20": 886.6403198242188,
      "A10/mb-per-thread": 12.23717041015625,
      "A10/lag-p95-20": 636.12,
      "A11/open": 74.862,
      "A11/scroll-gaps": 3,
      "A11/scroll-max-gap": 116.667,
      "A11/switch": 73.81,
      "B1/fresh-input": 2,
      "B1/cache-write": 5238,
      "B1/cache-read": 29346,
      "B1/output": 89,
      "B1/side-tokens": 35193,
      "B1/usd": 0.060707,
      "B2/system": 2251,
      "B2/tools": 18624,
      "B2/mcp-tools": 0,
      "B2/injected": 544,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 9143,
      "B3/cache-read": 99404,
      "B3/output": 2595,
      "B3/side-tokens": 40771,
      "B3/usd": 0.1711134,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 27.867063024361148,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 0,
      "C3/longest-lock": 0,
      "C4/survival": 0,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 4.231738950683333,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 4878778,
      "C1/usd-total": 3.553567999999999,
      "B1/total": 69867,
      "B1/cache-write-runs": 5238,
      "B3/total": 151763,
      "B2/total": 21550
    },
    "overallRank": 3
  },
  {
    "id": "zeron",
    "name": "Zeron",
    "runtime": "Rust",
    "measured": 12,
    "t1": 0,
    "t2": 9,
    "t3": 3,
    "t4": 0,
    "avgSpeedRank": 4,
    "avgWeightTokensRank": 4.33,
    "cells": {
      "A1/cold": {
        "rank": 3,
        "n": 15,
        "tier": "t2",
        "value": 1.8228705
      },
      "A2/relaunch": {
        "rank": 4,
        "n": 14,
        "tier": "t2",
        "value": 1.149329
      },
      "A3/default-mode": {
        "rank": 3,
        "n": 12,
        "tier": "t2",
        "value": 220.277
      },
      "A4/total": {
        "rank": 2,
        "n": 14,
        "tier": "t2",
        "value": 247.8065
      },
      "A8/p95": {
        "rank": 3,
        "n": 14,
        "tier": "t2",
        "value": 46.81
      },
      "A11/open": {
        "rank": 9,
        "n": 14,
        "tier": "t3",
        "value": 158.653
      },
      "A5/total": {
        "rank": 5,
        "n": 15,
        "tier": "t2",
        "value": 791.129150390625
      },
      "A6/front": {
        "rank": 2,
        "n": 16,
        "tier": "t2",
        "value": 0.32491802081548526
      },
      "A7/total-p95": {
        "rank": 3,
        "n": 13,
        "tier": "t2",
        "value": 1512.2728759765625
      },
      "A10/mb-per-thread": {
        "rank": 3,
        "n": 14,
        "tier": "t2",
        "value": 3.8308919270833335
      },
      "B1/total": {
        "rank": 6,
        "n": 15,
        "tier": "t3",
        "value": 34783
      },
      "B3/total": {
        "rank": 7,
        "n": 15,
        "tier": "t3",
        "value": 109216
      }
    },
    "values": {
      "A1/cold": 1.8228705,
      "A2/relaunch": 1.149329,
      "A3/default-mode": 220.277,
      "A4/total": 247.8065,
      "A4/before-request": 180.39187500000003,
      "A4/on-screen": 63.00808350000001,
      "A5/app": 117.63885498046875,
      "A5/main": 90.97149658203125,
      "A5/dedup": 118.09979248046875,
      "A5/windowserver-delta": 6.109375,
      "A5/agents": 673.4356079101562,
      "A5/agent-count": 5,
      "A5/total": 791.129150390625,
      "A6/front": 0.32491802081548526,
      "A6/covered": 0.041186550357826576,
      "A6/front-wakeups": 9.204535724698887,
      "A6/covered-wakeups": 5.070847581957324,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 172.836572265625,
      "A7/agents-p95": 1370.3879272460938,
      "A7/total-p95": 1512.2728759765625,
      "A7/app-peak": 197.77166748046875,
      "A7/per-agent-p95": 137.03879272460935,
      "A7/agent-count": 10,
      "A8/p50": 30.267,
      "A8/p95": 46.81,
      "A8/max": 49.246,
      "A8/missed": 9,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 175.10223388671875,
      "A10/mb-per-thread": 3.8308919270833335,
      "A10/lag-p95-20": 36.636,
      "A11/open": 158.653,
      "A11/scroll-gaps": 5,
      "A11/scroll-max-gap": 100,
      "A11/switch": 166.562,
      "B1/fresh-input": 2,
      "B1/cache-write": 5087,
      "B1/cache-read": 28580,
      "B1/output": 74,
      "B1/side-tokens": 1042,
      "B1/usd": 0.0480958,
      "B2/system": 2497,
      "B2/tools": 17829,
      "B2/mcp-tools": 0,
      "B2/injected": 544,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 7963,
      "B3/cache-read": 97475,
      "B3/output": 2469,
      "B3/side-tokens": 1085,
      "B3/usd": 0.137124,
      "B3/requests": 3,
      "B3/tool-calls": 3,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 539.8973055752839,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 6,
      "C3/longest-lock": 2.171713417,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 4.128146618050001,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 3246895,
      "C1/usd-total": 3.3502762999999987,
      "B1/total": 34783,
      "B1/cache-write-runs": 5087,
      "B3/total": 109216,
      "B2/total": 21001
    },
    "overallRank": 4
  },
  {
    "id": "diri",
    "name": "Diri",
    "runtime": "Rust",
    "measured": 10,
    "t1": 0,
    "t2": 5,
    "t3": 3,
    "t4": 2,
    "avgSpeedRank": 5.67,
    "avgWeightTokensRank": 7,
    "cells": {
      "A1/cold": {
        "rank": 8,
        "n": 15,
        "tier": "t3",
        "value": 3.0062594999999996
      },
      "A2/relaunch": {
        "rank": 3,
        "n": 14,
        "tier": "t2",
        "value": 0.6258735
      },
      "A3/default-mode": {
        "rank": 11,
        "n": 12,
        "tier": "t4",
        "value": 504.53200000000004
      },
      "A4/total": {
        "rank": 3,
        "n": 14,
        "tier": "t2",
        "value": 249.38
      },
      "A8/p95": {
        "rank": 4,
        "n": 14,
        "tier": "t2",
        "value": 57.402
      },
      "A11/open": {
        "rank": 5,
        "n": 14,
        "tier": "t2",
        "value": 140.526
      },
      "A5/total": null,
      "A6/front": {
        "rank": 7,
        "n": 16,
        "tier": "t3",
        "value": 0.7778287719658649
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": {
        "rank": 2,
        "n": 14,
        "tier": "t2",
        "value": 2.6053507486979166
      },
      "B1/total": {
        "rank": 7,
        "n": 15,
        "tier": "t3",
        "value": 36651
      },
      "B3/total": {
        "rank": 12,
        "n": 15,
        "tier": "t4",
        "value": 163855
      }
    },
    "values": {
      "A1/cold": 3.0062594999999996,
      "A2/relaunch": 0.6258735,
      "A3/default-mode": 504.53200000000004,
      "A4/total": 249.38,
      "A4/before-request": 105.63125,
      "A4/on-screen": 146.44054199999997,
      "A5/app": 97.57867431640625,
      "A5/main": 61.61956787109375,
      "A5/dedup": 97.69586181640625,
      "A5/windowserver-delta": 0.5390625,
      "A6/front": 0.7778287719658649,
      "A6/covered": 0.23524416070714055,
      "A6/front-wakeups": 147.5676665252599,
      "A6/covered-wakeups": 36.361606733379325,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A8/p50": 36.656,
      "A8/p95": 57.402,
      "A8/max": 105.415,
      "A8/missed": 1,
      "A9/no-sessions": 55.6907958984375,
      "A9/sessions-kept": 57.61260986328125,
      "A10/rest-20": 136.666748046875,
      "A10/mb-per-thread": 2.6053507486979166,
      "A10/lag-p95-20": 59.867,
      "A11/open": 140.526,
      "A11/scroll-gaps": 3,
      "A11/scroll-max-gap": 116.667,
      "A11/switch": 170.361,
      "B1/fresh-input": 2,
      "B1/cache-write": 7210,
      "B1/cache-read": 29346,
      "B1/output": 83,
      "B1/side-tokens": 9,
      "B1/usd": 0.0770134,
      "B2/system": 2251,
      "B2/tools": 18624,
      "B2/mcp-tools": 0,
      "B2/injected": 544,
      "B2/params": 131,
      "B3/fresh-input": 8,
      "B3/cache-write": 11453,
      "B3/cache-read": 104750,
      "B3/output": 3327,
      "B3/side-tokens": 44199,
      "B3/usd": 0.204936,
      "B3/requests": 3,
      "B3/tool-calls": 4,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 9.670454545454547,
      "C2/dropped": 0,
      "C3/locks": 13,
      "C3/longest-lock": 25.658225542,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "B1/total": 36651,
      "B1/cache-write-runs": 7210,
      "B3/total": 163855,
      "B2/total": 21550
    },
    "overallRank": 5
  },
  {
    "id": "cloudroom",
    "name": "Cloudroom",
    "runtime": "Electron",
    "measured": 9,
    "t1": 0,
    "t2": 4,
    "t3": 1,
    "t4": 4,
    "avgSpeedRank": 6.33,
    "avgWeightTokensRank": 8.67,
    "cells": {
      "A1/cold": null,
      "A2/relaunch": null,
      "A3/default-mode": null,
      "A4/total": {
        "rank": 10,
        "n": 14,
        "tier": "t4",
        "value": 939.044
      },
      "A8/p95": {
        "rank": 5,
        "n": 14,
        "tier": "t2",
        "value": 58.266
      },
      "A11/open": {
        "rank": 4,
        "n": 14,
        "tier": "t2",
        "value": 126.374
      },
      "A5/total": {
        "rank": 8,
        "n": 15,
        "tier": "t3",
        "value": 1343.2172241210938
      },
      "A6/front": {
        "rank": 15,
        "n": 16,
        "tier": "t4",
        "value": 10.026555491430997
      },
      "A7/total-p95": {
        "rank": 11,
        "n": 13,
        "tier": "t4",
        "value": 2908.396209716797
      },
      "A10/mb-per-thread": {
        "rank": 10,
        "n": 14,
        "tier": "t4",
        "value": 22.164274088541667
      },
      "B1/total": {
        "rank": 4,
        "n": 15,
        "tier": "t2",
        "value": 24962
      },
      "B3/total": {
        "rank": 4,
        "n": 15,
        "tier": "t2",
        "value": 80144
      }
    },
    "values": {
      "A4/total": 939.044,
      "A4/before-request": 736.719334,
      "A4/on-screen": 194.127209,
      "A5/app": 670.1397094726562,
      "A5/main": 70.17706298828125,
      "A5/dedup": 667.1709594726562,
      "A5/windowserver-delta": 5.140625,
      "A5/agents": 673.0618896484375,
      "A5/agent-count": 5,
      "A5/total": 1343.2172241210938,
      "A6/front": 10.026555491430997,
      "A6/covered": 1.368177254857745,
      "A6/front-wakeups": 431.0026456152475,
      "A6/covered-wakeups": 246.74455041599649,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 1463.8402191162108,
      "A7/agents-p95": 1444.3145294189453,
      "A7/total-p95": 2908.396209716797,
      "A7/app-peak": 1877.6569213867188,
      "A7/per-agent-p95": 143.7719274902344,
      "A7/agent-count": 10,
      "A8/p50": 49.349,
      "A8/p95": 58.266,
      "A8/max": 72.96,
      "A8/missed": 0,
      "A9/no-sessions": 47.50408935546875,
      "A9/sessions-kept": 47.5196533203125,
      "A10/rest-20": 1002.6038208007812,
      "A10/mb-per-thread": 22.164274088541667,
      "A10/lag-p95-20": 58.271,
      "A11/open": 126.374,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 66.667,
      "A11/switch": 139.411,
      "B1/fresh-input": 2,
      "B1/cache-write": 0,
      "B1/cache-read": 21022,
      "B1/output": 26,
      "B1/side-tokens": 3912,
      "B1/usd": 0.0056228,
      "B2/system": 4128,
      "B2/tools": 7098,
      "B2/mcp-tools": 0,
      "B2/injected": 520,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 1755,
      "B3/cache-read": 66273,
      "B3/output": 2227,
      "B3/side-tokens": 10267,
      "B3/usd": 0.07508509999999999,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 1300.7843461470172,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 10,
      "C3/longest-lock": 17.310121416999998,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 2,
      "C5/resumed": 1,
      "C5/manual-continue": 0,
      "C1/shipped": 5,
      "C1/time-to-green": 2.7964535389000003,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 2241888,
      "C1/usd-total": 2.2569352000000005,
      "B1/total": 24962,
      "B1/cache-write-runs": 0,
      "B3/total": 80144,
      "B2/total": 11877
    },
    "overallRank": 6
  },
  {
    "id": "synara",
    "name": "Synara",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 3,
    "t3": 7,
    "t4": 2,
    "avgSpeedRank": 6.67,
    "avgWeightTokensRank": 8,
    "cells": {
      "A1/cold": {
        "rank": 4,
        "n": 15,
        "tier": "t2",
        "value": 2.1039760000000003
      },
      "A2/relaunch": {
        "rank": 5,
        "n": 14,
        "tier": "t2",
        "value": 1.298
      },
      "A3/default-mode": {
        "rank": 9,
        "n": 12,
        "tier": "t4",
        "value": 266.64
      },
      "A4/total": {
        "rank": 7,
        "n": 14,
        "tier": "t3",
        "value": 674.7965
      },
      "A8/p95": {
        "rank": 7,
        "n": 14,
        "tier": "t3",
        "value": 74.443
      },
      "A11/open": {
        "rank": 8,
        "n": 14,
        "tier": "t3",
        "value": 152.188
      },
      "A5/total": {
        "rank": 6,
        "n": 15,
        "tier": "t3",
        "value": 844.765625
      },
      "A6/front": {
        "rank": 10,
        "n": 16,
        "tier": "t3",
        "value": 2.4488991248068754
      },
      "A7/total-p95": {
        "rank": 4,
        "n": 13,
        "tier": "t2",
        "value": 1723.9635009765625
      },
      "A10/mb-per-thread": {
        "rank": 12,
        "n": 14,
        "tier": "t4",
        "value": 26.907405598958334
      },
      "B1/total": {
        "rank": 10,
        "n": 15,
        "tier": "t3",
        "value": 38847
      },
      "B3/total": {
        "rank": 6,
        "n": 15,
        "tier": "t3",
        "value": 99166
      }
    },
    "values": {
      "A1/cold": 2.1039760000000003,
      "A2/relaunch": 1.298,
      "A3/default-mode": 266.64,
      "A4/total": 674.7965,
      "A4/before-request": 604.787375,
      "A4/on-screen": 72.64993749999996,
      "A5/app": 544.2440795898438,
      "A5/main": 62.45831298828125,
      "A5/dedup": 535.4003295898438,
      "A5/windowserver-delta": -0.328125,
      "A5/agents": 300.34967041015625,
      "A5/agent-count": 2,
      "A5/total": 844.765625,
      "A6/front": 2.4488991248068754,
      "A6/covered": 1.2539792751566508,
      "A6/front-wakeups": 255.51121496561433,
      "A6/covered-wakeups": 135.93782248554584,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 975.1679595947265,
      "A7/agents-p95": 784.4463256835937,
      "A7/total-p95": 1723.9635009765625,
      "A7/app-peak": 1327.685302734375,
      "A7/per-agent-p95": 156.88926513671873,
      "A7/agent-count": 5,
      "A8/p50": 33.146,
      "A8/p95": 74.443,
      "A8/max": 132.194,
      "A8/missed": 2,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 947.8551635742188,
      "A10/mb-per-thread": 26.907405598958334,
      "A10/lag-p95-20": 54.539,
      "A11/open": 152.188,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 83.333,
      "A11/switch": 153.159,
      "B1/fresh-input": 2,
      "B1/cache-write": 11913.5,
      "B1/cache-read": 11913.5,
      "B1/output": 81,
      "B1/side-tokens": 14937,
      "B1/usd": 0.12288355000000001,
      "B2/system": 2924,
      "B2/tools": 8264,
      "B2/mcp-tools": 430,
      "B2/injected": 1105,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 6579,
      "B3/cache-read": 69367,
      "B3/output": 2587.5,
      "B3/side-tokens": 20626.5,
      "B3/usd": 0.1440615,
      "B3/requests": 3,
      "B3/tool-calls": 4,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 569.9725341796875,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 17,
      "C3/longest-lock": 6.634896125,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 4.47567703125,
      "C1/fan-out-max": 1,
      "C1/fan-out-total": 1,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 2233862,
      "C1/usd-total": 2.424507400000001,
      "B1/total": 38847,
      "B1/cache-write-runs": 11913.5,
      "B3/total": 99166,
      "B2/total": 12854
    },
    "overallRank": 7
  },
  {
    "id": "paseo",
    "name": "Paseo",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 3,
    "t3": 6,
    "t4": 3,
    "avgSpeedRank": 8.5,
    "avgWeightTokensRank": 5.5,
    "cells": {
      "A1/cold": {
        "rank": 13,
        "n": 15,
        "tier": "t4",
        "value": 4.3217515
      },
      "A2/relaunch": {
        "rank": 13,
        "n": 14,
        "tier": "t4",
        "value": 3.147299
      },
      "A3/default-mode": {
        "rank": 10,
        "n": 12,
        "tier": "t4",
        "value": 292.22
      },
      "A4/total": {
        "rank": 6,
        "n": 14,
        "tier": "t3",
        "value": 626.208
      },
      "A8/p95": {
        "rank": 2,
        "n": 14,
        "tier": "t2",
        "value": 45.409
      },
      "A11/open": {
        "rank": 7,
        "n": 14,
        "tier": "t3",
        "value": 151.343
      },
      "A5/total": {
        "rank": 7,
        "n": 15,
        "tier": "t3",
        "value": 1285.6967163085938
      },
      "A6/front": {
        "rank": 8,
        "n": 16,
        "tier": "t3",
        "value": 0.8684287614337238
      },
      "A7/total-p95": {
        "rank": 6,
        "n": 13,
        "tier": "t3",
        "value": 2205.248095703125
      },
      "A10/mb-per-thread": {
        "rank": 8,
        "n": 14,
        "tier": "t3",
        "value": 12.54912109375
      },
      "B1/total": {
        "rank": 2,
        "n": 15,
        "tier": "t2",
        "value": 19504
      },
      "B3/total": {
        "rank": 2,
        "n": 15,
        "tier": "t2",
        "value": 67047
      }
    },
    "values": {
      "A1/cold": 4.3217515,
      "A2/relaunch": 3.147299,
      "A3/default-mode": 292.22,
      "A4/total": 626.208,
      "A4/before-request": 566.317125,
      "A4/on-screen": 68.40141600000004,
      "A5/app": 605.588623046875,
      "A5/main": 93.37969970703125,
      "A5/dedup": 604.307373046875,
      "A5/windowserver-delta": 1.328125,
      "A5/agents": 681.0143432617188,
      "A5/agent-count": 5,
      "A5/total": 1285.6967163085938,
      "A6/front": 0.8684287614337238,
      "A6/covered": 0.6988656211843087,
      "A6/front-wakeups": 247.36043087125813,
      "A6/covered-wakeups": 228.86471769063135,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 850.4274536132813,
      "A7/agents-p95": 1390.4213623046876,
      "A7/total-p95": 2205.248095703125,
      "A7/app-peak": 1024.6513671875,
      "A7/per-agent-p95": 139.04213623046874,
      "A7/agent-count": 10,
      "A8/p50": 34.568,
      "A8/p95": 45.409,
      "A8/max": 58.001,
      "A8/missed": 0,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 793.825439453125,
      "A10/mb-per-thread": 12.54912109375,
      "A10/lag-p95-20": 52.114,
      "A11/open": 151.343,
      "A11/scroll-gaps": 3,
      "A11/scroll-max-gap": 57.861,
      "A11/switch": 151.884,
      "B1/fresh-input": 2,
      "B1/cache-write": 0,
      "B1/cache-read": 19407,
      "B1/output": 94,
      "B1/side-tokens": 0,
      "B1/usd": 0.005789399999999999,
      "B2/system": 1908,
      "B2/tools": 8264,
      "B2/mcp-tools": 0,
      "B2/injected": 544,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 3583,
      "B3/cache-read": 59945,
      "B3/output": 2572,
      "B3/side-tokens": 1232,
      "B3/usd": 0.0941694,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 378.15427468039775,
      "C2/dropped": 1,
      "C2/applied": 3,
      "C3/locks": 12,
      "C3/longest-lock": 6,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 4.178606515283334,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 2558873,
      "C1/usd-total": 2.8387617299999994,
      "B1/total": 19504,
      "B1/cache-write-runs": 0,
      "B3/total": 67047,
      "B2/total": 10847
    },
    "overallRank": 8
  },
  {
    "id": "bb",
    "name": "bb",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 7,
    "t4": 3,
    "avgSpeedRank": 9.67,
    "avgWeightTokensRank": 6.67,
    "cells": {
      "A1/cold": {
        "rank": 10,
        "n": 15,
        "tier": "t3",
        "value": 3.4025594999999997
      },
      "A2/relaunch": {
        "rank": 10,
        "n": 14,
        "tier": "t4",
        "value": 2.2501105
      },
      "A3/default-mode": {
        "rank": 7,
        "n": 12,
        "tier": "t3",
        "value": 242.83249999999998
      },
      "A4/total": {
        "rank": 8,
        "n": 14,
        "tier": "t3",
        "value": 695.928
      },
      "A8/p95": {
        "rank": 10,
        "n": 14,
        "tier": "t4",
        "value": 93.979
      },
      "A11/open": {
        "rank": 13,
        "n": 14,
        "tier": "t4",
        "value": 339.226
      },
      "A5/total": {
        "rank": 10,
        "n": 15,
        "tier": "t3",
        "value": 1516.8680419921875
      },
      "A6/front": {
        "rank": 11,
        "n": 16,
        "tier": "t3",
        "value": 2.4935671480259214
      },
      "A7/total-p95": {
        "rank": 7,
        "n": 13,
        "tier": "t3",
        "value": 2392.0648803710938
      },
      "A10/mb-per-thread": {
        "rank": 6,
        "n": 14,
        "tier": "t3",
        "value": 10.734745279947917
      },
      "B1/total": {
        "rank": 3,
        "n": 15,
        "tier": "t2",
        "value": 21752
      },
      "B3/total": {
        "rank": 3,
        "n": 15,
        "tier": "t2",
        "value": 73550
      }
    },
    "values": {
      "A1/cold": 3.4025594999999997,
      "A2/relaunch": 2.2501105,
      "A3/default-mode": 242.83249999999998,
      "A4/total": 695.928,
      "A4/before-request": 536.9781455,
      "A4/on-screen": 143.599063,
      "A5/app": 792.3299560546875,
      "A5/main": 71.6612548828125,
      "A5/dedup": 786.9393310546875,
      "A5/windowserver-delta": -0.890625,
      "A5/agents": 725.2490234375,
      "A5/agent-count": 5,
      "A5/total": 1516.8680419921875,
      "A6/front": 2.4935671480259214,
      "A6/covered": 1.0389726336965948,
      "A6/front-wakeups": 270.5846407874686,
      "A6/covered-wakeups": 155.98958872748602,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 951.6687103271485,
      "A7/agents-p95": 1467.0502197265625,
      "A7/total-p95": 2392.0648803710938,
      "A7/app-peak": 1137.1057739257812,
      "A7/per-agent-p95": 146.70502197265625,
      "A7/agent-count": 10,
      "A8/p50": 36.959,
      "A8/p95": 93.979,
      "A8/max": 126.629,
      "A8/missed": 7,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 1039.5762939453125,
      "A10/rest-20": 953.3511352539062,
      "A10/mb-per-thread": 10.734745279947917,
      "A10/lag-p95-20": 95.867,
      "A11/open": 339.226,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 100,
      "A11/switch": 310.837,
      "B1/fresh-input": 2,
      "B1/cache-write": 0,
      "B1/cache-read": 21657,
      "B1/output": 93,
      "B1/side-tokens": 0,
      "B1/usd": 0.006499400000000001,
      "B2/system": 2592,
      "B2/tools": 8264,
      "B2/mcp-tools": 0,
      "B2/injected": 543,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 2919,
      "B3/cache-read": 66637,
      "B3/output": 2605,
      "B3/side-tokens": 1232,
      "B3/usd": 0.0919558,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": -281.4200806265394,
      "C2/dropped": 1,
      "C2/applied": 3,
      "C3/locks": 17,
      "C3/longest-lock": 18.608367375,
      "C5/survival": 0,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 5.882473008333334,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 2638554,
      "C1/usd-total": 3.1084181999999996,
      "B1/total": 21752,
      "B1/cache-write-runs": 0,
      "B3/total": 73550,
      "B2/total": 11530
    },
    "overallRank": 9
  },
  {
    "id": "emdash",
    "name": "Emdash",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 10.17,
    "avgWeightTokensRank": 9.5,
    "cells": {
      "A1/cold": {
        "rank": 12,
        "n": 15,
        "tier": "t4",
        "value": 4.2720115
      },
      "A2/relaunch": {
        "rank": 12,
        "n": 14,
        "tier": "t4",
        "value": 2.7798445000000003
      },
      "A3/default-mode": {
        "rank": 2,
        "n": 12,
        "tier": "t2",
        "value": 165.893
      },
      "A4/total": {
        "rank": 9,
        "n": 14,
        "tier": "t3",
        "value": 883.2165
      },
      "A8/p95": {
        "rank": 14,
        "n": 14,
        "tier": "t4",
        "value": 777.274
      },
      "A11/open": {
        "rank": 12,
        "n": 14,
        "tier": "t4",
        "value": 215.024
      },
      "A5/total": {
        "rank": 15,
        "n": 15,
        "tier": "t4",
        "value": 2397.3660278320312
      },
      "A6/front": {
        "rank": 9,
        "n": 16,
        "tier": "t3",
        "value": 1.916435388686519
      },
      "A7/total-p95": {
        "rank": 12,
        "n": 13,
        "tier": "t4",
        "value": 3383.416748046875
      },
      "A10/mb-per-thread": {
        "rank": 4,
        "n": 14,
        "tier": "t2",
        "value": 4.37086181640625
      },
      "B1/total": {
        "rank": 8,
        "n": 15,
        "tier": "t3",
        "value": 38619
      },
      "B3/total": {
        "rank": 9,
        "n": 15,
        "tier": "t3",
        "value": 125274
      }
    },
    "values": {
      "A1/cold": 4.2720115,
      "A2/relaunch": 2.7798445000000003,
      "A3/default-mode": 165.893,
      "A4/total": 883.2165,
      "A4/before-request": 733.3945205,
      "A4/on-screen": 152.48679199999998,
      "A5/app": 1520.4296875,
      "A5/main": 208.63153076171875,
      "A5/dedup": 1513.6953125,
      "A5/windowserver-delta": -3.328125,
      "A5/agents": 876.9519653320312,
      "A5/agent-count": 5,
      "A5/total": 2397.3660278320312,
      "A6/front": 1.916435388686519,
      "A6/covered": 1.8832887890926904,
      "A6/front-wakeups": 135.2622638208876,
      "A6/covered-wakeups": 363.22125193360307,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 1637.4189331054688,
      "A7/agents-p95": 1772.7773834228515,
      "A7/total-p95": 3383.416748046875,
      "A7/app-peak": 2672.9918823242188,
      "A7/per-agent-p95": 177.27773834228515,
      "A7/agent-count": 10,
      "A8/p50": 41.036,
      "A8/p95": 777.274,
      "A8/max": 1818.772,
      "A8/missed": 0,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 1585.9926147460938,
      "A10/mb-per-thread": 4.37086181640625,
      "A10/lag-p95-20": 1681.032,
      "A11/open": 215.024,
      "A11/scroll-gaps": 3,
      "A11/scroll-max-gap": 100,
      "A11/switch": 221.889,
      "B1/fresh-input": 2,
      "B1/cache-write": 8636,
      "B1/cache-read": 29882,
      "B1/output": 90,
      "B1/side-tokens": 9,
      "B1/usd": 0.07688539999999999,
      "B2/system": 2325,
      "B2/tools": 18978,
      "B2/mcp-tools": 0,
      "B2/injected": 545,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 12278,
      "B3/cache-read": 108570,
      "B3/output": 3068,
      "B3/side-tokens": 1237,
      "B3/usd": 0.18149,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": -150.96458296342334,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 8,
      "C3/longest-lock": 6,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "B1/total": 38619,
      "B1/cache-write-runs": 8636,
      "B3/total": 125274,
      "B2/total": 21979
    },
    "overallRank": 10
  },
  {
    "id": "monocode",
    "name": "MonoCode",
    "runtime": "Tauri",
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 10.83,
    "avgWeightTokensRank": 8,
    "cells": {
      "A1/cold": {
        "rank": 14,
        "n": 15,
        "tier": "t4",
        "value": 4.6492495
      },
      "A2/relaunch": {
        "rank": 11,
        "n": 14,
        "tier": "t4",
        "value": 2.305677
      },
      "A3/default-mode": {
        "rank": 8,
        "n": 12,
        "tier": "t3",
        "value": 261.3075
      },
      "A4/total": {
        "rank": 11,
        "n": 14,
        "tier": "t4",
        "value": 1168.739
      },
      "A8/p95": {
        "rank": 11,
        "n": 14,
        "tier": "t4",
        "value": 95.335
      },
      "A11/open": {
        "rank": 10,
        "n": 14,
        "tier": "t4",
        "value": 165.412
      },
      "A5/total": {
        "rank": 4,
        "n": 15,
        "tier": "t2",
        "value": 783.11767578125
      },
      "A6/front": {
        "rank": 13,
        "n": 16,
        "tier": "t4",
        "value": 3.8000988373130733
      },
      "A7/total-p95": {
        "rank": 8,
        "n": 13,
        "tier": "t3",
        "value": 2490.262109375
      },
      "A10/mb-per-thread": {
        "rank": 9,
        "n": 14,
        "tier": "t3",
        "value": 13.766451009114583
      },
      "B1/total": {
        "rank": 9,
        "n": 15,
        "tier": "t3",
        "value": 38623
      },
      "B3/total": {
        "rank": 5,
        "n": 15,
        "tier": "t2",
        "value": 85384
      }
    },
    "values": {
      "A1/cold": 4.6492495,
      "A2/relaunch": 2.305677,
      "A3/default-mode": 261.3075,
      "A4/total": 1168.739,
      "A4/before-request": 1029.9762495,
      "A4/on-screen": 137.85697949999997,
      "A5/app": 386.9376220703125,
      "A5/main": 44.3310546875,
      "A5/dedup": 386.41424560546875,
      "A5/windowserver-delta": 0,
      "A5/agents": 396.2581787109375,
      "A5/agent-count": 3,
      "A5/total": 783.11767578125,
      "A6/front": 3.8000988373130733,
      "A6/covered": 3.0334124090741974,
      "A6/front-wakeups": 187.19551335848107,
      "A6/covered-wakeups": 157.60732534013897,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 1787.9625549316406,
      "A7/agents-p95": 845.6138427734375,
      "A7/total-p95": 2490.262109375,
      "A7/app-peak": 1912.3411865234375,
      "A7/per-agent-p95": 142.6311376953125,
      "A7/agent-count": 5,
      "A8/p50": 70.284,
      "A8/p95": 95.335,
      "A8/max": 118.953,
      "A8/missed": 0,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 593.4343872070312,
      "A10/mb-per-thread": 13.766451009114583,
      "A10/lag-p95-20": 100.308,
      "A11/open": 165.412,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 83.333,
      "A11/switch": 107.236,
      "B1/fresh-input": 2,
      "B1/cache-write": 0,
      "B1/cache-read": 19407,
      "B1/output": 70,
      "B1/side-tokens": 19144,
      "B1/usd": 0.00563278,
      "B2/system": 1908,
      "B2/tools": 8264,
      "B2/mcp-tools": 0,
      "B2/injected": 546,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 3569,
      "B3/cache-read": 60006,
      "B3/output": 2533,
      "B3/side-tokens": 19890,
      "B3/usd": 0.09063501,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 461.90984552556813,
      "C2/dropped": 3,
      "C2/applied": 3,
      "C3/locks": 0,
      "C3/longest-lock": 0,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 2,
      "C5/resumed": 1,
      "C5/manual-continue": 0,
      "B1/total": 38623,
      "B1/cache-write-runs": 0,
      "B3/total": 85384,
      "B2/total": 10849
    },
    "overallRank": 11
  },
  {
    "id": "t3code",
    "name": "T3 Code",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 1,
    "t3": 5,
    "t4": 6,
    "avgSpeedRank": 10,
    "avgWeightTokensRank": 9.67,
    "cells": {
      "A1/cold": {
        "rank": 9,
        "n": 15,
        "tier": "t3",
        "value": 3.1280415
      },
      "A2/relaunch": {
        "rank": 9,
        "n": 14,
        "tier": "t3",
        "value": 2.090431
      },
      "A3/default-mode": {
        "rank": 5,
        "n": 12,
        "tier": "t3",
        "value": 235.897
      },
      "A4/total": {
        "rank": 13,
        "n": 14,
        "tier": "t4",
        "value": 1691.2069999999999
      },
      "A8/p95": {
        "rank": 13,
        "n": 14,
        "tier": "t4",
        "value": 365.332
      },
      "A11/open": {
        "rank": 11,
        "n": 14,
        "tier": "t4",
        "value": 186.33
      },
      "A5/total": {
        "rank": 9,
        "n": 15,
        "tier": "t3",
        "value": 1385.8115234375
      },
      "A6/front": {
        "rank": 12,
        "n": 16,
        "tier": "t4",
        "value": 3.19359121004843
      },
      "A7/total-p95": {
        "rank": 5,
        "n": 13,
        "tier": "t2",
        "value": 1785.990411376953
      },
      "A10/mb-per-thread": {
        "rank": 11,
        "n": 14,
        "tier": "t4",
        "value": 25.618644205729165
      },
      "B1/total": {
        "rank": 11,
        "n": 15,
        "tier": "t4",
        "value": 48263
      },
      "B3/total": {
        "rank": 10,
        "n": 15,
        "tier": "t3",
        "value": 132778
      }
    },
    "values": {
      "A1/cold": 3.1280415,
      "A2/relaunch": 2.090431,
      "A3/default-mode": 235.897,
      "A4/total": 1691.2069999999999,
      "A4/before-request": 1539.0488335,
      "A4/on-screen": 144.97779149999997,
      "A5/app": 623.4114990234375,
      "A5/main": 94.380126953125,
      "A5/dedup": 577.0833740234375,
      "A5/windowserver-delta": 5.375,
      "A5/agents": 762.3453369140625,
      "A5/agent-count": 5,
      "A5/total": 1385.8115234375,
      "A6/front": 3.19359121004843,
      "A6/covered": 0.6451450932322045,
      "A6/front-wakeups": 158.96044765451688,
      "A6/covered-wakeups": 30.64134938143466,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 1013.3776397705077,
      "A7/agents-p95": 815.898648071289,
      "A7/total-p95": 1785.990411376953,
      "A7/app-peak": 1196.6179809570312,
      "A7/per-agent-p95": 163.11613525390624,
      "A7/agent-count": 5,
      "A8/p50": 40.565,
      "A8/p95": 365.332,
      "A8/max": 532.796,
      "A8/missed": 6,
      "A9/no-sessions": 0,
      "A9/sessions-kept": 0,
      "A10/rest-20": 1007.691162109375,
      "A10/mb-per-thread": 25.618644205729165,
      "A10/lag-p95-20": 99.496,
      "A11/open": 186.33,
      "A11/scroll-gaps": 2,
      "A11/scroll-max-gap": 67.521,
      "A11/switch": 189.945,
      "B1/fresh-input": 2,
      "B1/cache-write": 7795,
      "B1/cache-read": 30077,
      "B1/output": 67,
      "B1/side-tokens": 10333,
      "B1/usd": 0.1255522,
      "B2/system": 3718,
      "B2/tools": 17752,
      "B2/mcp-tools": 493,
      "B2/injected": 545,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 11532,
      "B3/cache-read": 107604,
      "B3/output": 2941,
      "B3/side-tokens": 10592,
      "B3/usd": 0.21796229999999997,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 12.363869406960225,
      "C2/dropped": 0,
      "C3/locks": 24,
      "C3/longest-lock": 6,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 4.677320209716667,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 5,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 3598839,
      "C1/usd-total": 3.735442000000001,
      "B1/total": 48263,
      "B1/cache-write-runs": 7795,
      "B3/total": 132778,
      "B2/total": 22639
    },
    "overallRank": 12
  },
  {
    "id": "superset",
    "name": "Paradev",
    "runtime": "Electron",
    "measured": 11,
    "t1": 0,
    "t2": 1,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 7.2,
    "avgWeightTokensRank": 12.67,
    "cells": {
      "A1/cold": {
        "rank": 6,
        "n": 15,
        "tier": "t3",
        "value": 2.8989059999999998
      },
      "A2/relaunch": null,
      "A3/default-mode": {
        "rank": 4,
        "n": 12,
        "tier": "t2",
        "value": 220.381
      },
      "A4/total": {
        "rank": 12,
        "n": 14,
        "tier": "t4",
        "value": 1653.7485000000001
      },
      "A8/p95": {
        "rank": 8,
        "n": 14,
        "tier": "t3",
        "value": 75.437
      },
      "A11/open": {
        "rank": 6,
        "n": 14,
        "tier": "t3",
        "value": 148.454
      },
      "A5/total": {
        "rank": 11,
        "n": 15,
        "tier": "t4",
        "value": 1528.2567138671875
      },
      "A6/front": {
        "rank": 14,
        "n": 16,
        "tier": "t4",
        "value": 5.299783870874533
      },
      "A7/total-p95": {
        "rank": 9,
        "n": 13,
        "tier": "t3",
        "value": 2632.8162353515627
      },
      "A10/mb-per-thread": {
        "rank": 14,
        "n": 14,
        "tier": "t4",
        "value": 32.982356770833334
      },
      "B1/total": {
        "rank": 15,
        "n": 15,
        "tier": "t4",
        "value": 120417
      },
      "B3/total": {
        "rank": 13,
        "n": 15,
        "tier": "t4",
        "value": 189333
      }
    },
    "values": {
      "A1/cold": 2.8989059999999998,
      "A3/default-mode": 220.381,
      "A4/total": 1653.7485000000001,
      "A4/before-request": 1483.882729,
      "A4/on-screen": 168.46527100000003,
      "A5/app": 710.9922485351562,
      "A5/main": 96.92694091796875,
      "A5/dedup": 707.8828735351562,
      "A5/windowserver-delta": 0.875,
      "A5/agents": 819.3738403320312,
      "A5/agent-count": 5,
      "A5/total": 1528.2567138671875,
      "A6/front": 5.299783870874533,
      "A6/covered": 2.7903548033015033,
      "A6/front-wakeups": 275.6328016234049,
      "A6/covered-wakeups": 137.3558006116657,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 931.1794799804687,
      "A7/agents-p95": 1734.9241943359375,
      "A7/total-p95": 2632.8162353515627,
      "A7/app-peak": 1079.9556274414062,
      "A7/per-agent-p95": 173.33975708007813,
      "A7/agent-count": 10,
      "A8/p50": 59.08,
      "A8/p95": 75.437,
      "A8/max": 78.004,
      "A8/missed": 1,
      "A9/no-sessions": 370.5118408203125,
      "A9/sessions-kept": 368.83203125,
      "A10/rest-20": 1205.7276000976562,
      "A10/mb-per-thread": 32.982356770833334,
      "A10/lag-p95-20": 74.513,
      "A11/open": 148.454,
      "A11/scroll-gaps": 3,
      "A11/scroll-max-gap": 116.667,
      "A11/switch": 165.079,
      "B1/fresh-input": 2,
      "B1/cache-write": 9164,
      "B1/cache-read": 29048,
      "B1/output": 152,
      "B1/side-tokens": 82051,
      "B1/usd": 0.09818171,
      "B2/system": 2325,
      "B2/tools": 18955,
      "B2/mcp-tools": 0,
      "B2/injected": 568,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 12370,
      "B3/cache-read": 107227,
      "B3/output": 2838,
      "B3/side-tokens": 66867,
      "B3/usd": 0.20018928000000002,
      "B3/requests": 3,
      "B3/tool-calls": 2,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 762.4643541882921,
      "C2/dropped": 0,
      "C3/locks": 7,
      "C3/longest-lock": 16.963981291,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "C1/shipped": 5,
      "C1/time-to-green": 6.286970440983334,
      "C1/fan-out-max": 5,
      "C1/fan-out-total": 9,
      "C1/handoff": 4,
      "C1/codes-placed": 4,
      "C1/tokens-total": 6157575,
      "C1/usd-total": 4.327600900000001,
      "B1/total": 120417,
      "B1/cache-write-runs": 9164,
      "B3/total": 189333,
      "B2/total": 21979
    },
    "overallRank": 13
  },
  {
    "id": "traycer",
    "name": "Traycer",
    "runtime": "Electron",
    "measured": 12,
    "t1": 0,
    "t2": 0,
    "t3": 0,
    "t4": 12,
    "avgSpeedRank": 13.5,
    "avgWeightTokensRank": 13.67,
    "cells": {
      "A1/cold": {
        "rank": 15,
        "n": 15,
        "tier": "t4",
        "value": 11.514082
      },
      "A2/relaunch": {
        "rank": 14,
        "n": 14,
        "tier": "t4",
        "value": 4.5457920000000005
      },
      "A3/default-mode": {
        "rank": 12,
        "n": 12,
        "tier": "t4",
        "value": 669.942
      },
      "A4/total": {
        "rank": 14,
        "n": 14,
        "tier": "t4",
        "value": 1702.115
      },
      "A8/p95": {
        "rank": 12,
        "n": 14,
        "tier": "t4",
        "value": 107.031
      },
      "A11/open": {
        "rank": 14,
        "n": 14,
        "tier": "t4",
        "value": 1052.73
      },
      "A5/total": {
        "rank": 14,
        "n": 15,
        "tier": "t4",
        "value": 1813.8682556152344
      },
      "A6/front": {
        "rank": 16,
        "n": 16,
        "tier": "t4",
        "value": 34.89581977942552
      },
      "A7/total-p95": {
        "rank": 13,
        "n": 13,
        "tier": "t4",
        "value": 4597.155120849609
      },
      "A10/mb-per-thread": {
        "rank": 13,
        "n": 14,
        "tier": "t4",
        "value": 30.943412272135415
      },
      "B1/total": {
        "rank": 12,
        "n": 15,
        "tier": "t4",
        "value": 66784
      },
      "B3/total": {
        "rank": 14,
        "n": 15,
        "tier": "t4",
        "value": 278315
      }
    },
    "values": {
      "A1/cold": 11.514082,
      "A2/relaunch": 4.5457920000000005,
      "A3/default-mode": 669.942,
      "A4/total": 1702.115,
      "A4/before-request": 858.1536249999999,
      "A4/on-screen": 844.5756875000001,
      "A5/app": 1051.8128662109375,
      "A5/main": 129.443359375,
      "A5/dedup": 1046.4066162109375,
      "A5/windowserver-delta": -1.078125,
      "A5/agents": 762.0944213867188,
      "A5/agent-count": 6,
      "A5/total": 1813.8682556152344,
      "A6/front": 34.89581977942552,
      "A6/covered": 2.4612518989953482,
      "A6/front-wakeups": 595.2270268278971,
      "A6/covered-wakeups": 329.526612295931,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A7/app-p95": 3766.011053466797,
      "A7/agents-p95": 868.7666625976562,
      "A7/total-p95": 4597.155120849609,
      "A7/app-peak": 4407.383544921875,
      "A7/per-agent-p95": 144.79444376627603,
      "A7/agent-count": 6,
      "A8/p50": 68.564,
      "A8/p95": 107.031,
      "A8/max": 149.446,
      "A8/missed": 0,
      "A9/no-sessions": 766.0654296875,
      "A9/sessions-kept": 687.6917114257812,
      "A10/rest-20": 1515.9640502929688,
      "A10/mb-per-thread": 30.943412272135415,
      "A10/lag-p95-20": 180.67,
      "A11/open": 1052.73,
      "A11/scroll-gaps": 5,
      "A11/scroll-max-gap": 50,
      "A11/switch": 1180.584,
      "B1/fresh-input": 2,
      "B1/cache-write": 12125,
      "B1/cache-read": 54584,
      "B1/output": 72,
      "B1/side-tokens": 0,
      "B1/usd": 0.10936080000000001,
      "B2/system": 4681,
      "B2/tools": 17747,
      "B2/mcp-tools": 20244,
      "B2/injected": 545,
      "B2/params": 131,
      "B3/fresh-input": 6,
      "B3/cache-write": 14854,
      "B3/cache-read": 189508,
      "B3/output": 2599,
      "B3/side-tokens": 71338,
      "B3/usd": 0.2359592,
      "B3/requests": 3,
      "B3/tool-calls": 3,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": 1393.676795372596,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 4,
      "C3/longest-lock": 42,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "B1/total": 66784,
      "B1/cache-write-runs": 12125,
      "B3/total": 278315,
      "B2/total": 43348
    },
    "overallRank": 14
  },
  {
    "id": "capy",
    "name": "Capy",
    "runtime": "Electron",
    "measured": 4,
    "t1": 0,
    "t2": 2,
    "t3": 2,
    "t4": 0,
    "avgSpeedRank": 7,
    "avgWeightTokensRank": 2.5,
    "cells": {
      "A1/cold": {
        "rank": 7,
        "n": 15,
        "tier": "t3",
        "value": 2.925411
      },
      "A2/relaunch": {
        "rank": 7,
        "n": 14,
        "tier": "t3",
        "value": 1.8937300000000001
      },
      "A3/default-mode": null,
      "A4/total": null,
      "A8/p95": null,
      "A11/open": null,
      "A5/total": {
        "rank": 2,
        "n": 15,
        "tier": "t2",
        "value": 365.46148681640625
      },
      "A6/front": {
        "rank": 3,
        "n": 16,
        "tier": "t2",
        "value": 0.5584736996514174
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": null,
      "B1/total": null,
      "B3/total": null
    },
    "values": {
      "A1/cold": 2.925411,
      "A2/relaunch": 1.8937300000000001,
      "A5/app": 365.46148681640625,
      "A5/main": 82.2708740234375,
      "A5/dedup": 363.11773681640625,
      "A5/windowserver-delta": -0.328125,
      "A5/agents": 0,
      "A5/agent-count": 0,
      "A5/total": 365.46148681640625,
      "A6/front": 0.5584736996514174,
      "A6/covered": 0.4983911422777086,
      "A6/front-wakeups": 33.957886930340806,
      "A6/covered-wakeups": 32.13073072770194,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A9/no-sessions": 0,
      "A12/slope": -700.7684326171875
    },
    "overallRank": 15
  },
  {
    "id": "claude-desktop",
    "name": "Claude desktop",
    "runtime": "Electron",
    "measured": 6,
    "t1": 0,
    "t2": 2,
    "t3": 1,
    "t4": 3,
    "avgSpeedRank": 5.5,
    "avgWeightTokensRank": 11.25,
    "cells": {
      "A1/cold": {
        "rank": 5,
        "n": 15,
        "tier": "t2",
        "value": 2.488935
      },
      "A2/relaunch": {
        "rank": 6,
        "n": 14,
        "tier": "t3",
        "value": 1.4936450000000001
      },
      "A3/default-mode": null,
      "A4/total": null,
      "A8/p95": null,
      "A11/open": null,
      "A5/total": {
        "rank": 12,
        "n": 15,
        "tier": "t4",
        "value": 1531.0059204101562
      },
      "A6/front": {
        "rank": 4,
        "n": 16,
        "tier": "t2",
        "value": 0.7013287600898797
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": null,
      "B1/total": {
        "rank": 14,
        "n": 15,
        "tier": "t4",
        "value": 76174
      },
      "B3/total": {
        "rank": 15,
        "n": 15,
        "tier": "t4",
        "value": 370596
      }
    },
    "values": {
      "A1/cold": 2.488935,
      "A2/relaunch": 1.4936450000000001,
      "A5/app": 817.410888671875,
      "A5/main": 198.03656005859375,
      "A5/dedup": 814.676513671875,
      "A5/windowserver-delta": -0.328125,
      "A5/agents": 713.1419067382812,
      "A5/agent-count": 5,
      "A5/total": 1531.0059204101562,
      "A6/front": 0.7013287600898797,
      "A6/covered": 0.6210501639412267,
      "A6/front-wakeups": 29.735199949514108,
      "A6/covered-wakeups": 24.2322017937733,
      "A6/front-energy": 0,
      "A6/covered-energy": 0,
      "A9/no-sessions": 0,
      "B1/fresh-input": 2,
      "B1/cache-write": 16395,
      "B1/cache-read": 52185,
      "B1/output": 125,
      "B1/side-tokens": 7446,
      "B1/usd": 0.14506190000000002,
      "B2/system": 8574,
      "B2/tools": 10985,
      "B2/mcp-tools": 17525,
      "B2/injected": 570,
      "B2/params": 15139,
      "B3/fresh-input": 8,
      "B3/cache-write": 20884,
      "B3/cache-read": 263185,
      "B3/output": 3331,
      "B3/side-tokens": 83092,
      "B3/usd": 0.3152059,
      "B3/requests": 4,
      "B3/tool-calls": 4,
      "B4/in-request": 1,
      "B4/obeyed": 1,
      "A12/slope": -193.55662952769885,
      "C2/dropped": 0,
      "C2/applied": 3,
      "C3/locks": 12,
      "C3/longest-lock": 21.999478833,
      "C4/survival": 1,
      "C4/resumed": 0,
      "C4/manual-continue": 1,
      "C5/survival": 1,
      "C5/resumed": 0,
      "C5/manual-continue": 1,
      "B1/total": 76174,
      "B1/cache-write-runs": 16395,
      "B3/total": 370596,
      "B2/total": 52793
    },
    "overallRank": 16
  }
];

export const RODER_NORMALIZED = {
  overallRank: 1,
  t1: 6,
  t2: 6,
  t3: 0,
  t4: 0,
  avgSpeedRank: 1.67,
  avgWeightTokensRank: 1.83,
  cells: {
  "A1/cold": {
    "rank": 2,
    "n": 15,
    "tier": "t2",
    "value": 1.71
  },
  "A2/relaunch": {
    "rank": 3,
    "n": 14,
    "tier": "t2",
    "value": 0.66
  },
  "A3/default-mode": {
    "rank": 1,
    "n": 12,
    "tier": "t1",
    "value": 59.03
  },
  "A4/total": {
    "rank": 2,
    "n": 14,
    "tier": "t2",
    "value": 244.52
  },
  "A8/p95": {
    "rank": 1,
    "n": 14,
    "tier": "t1",
    "value": 36.5
  },
  "A11/open": {
    "rank": 1,
    "n": 14,
    "tier": "t1",
    "value": 16.42
  },
  "A5/total": {
    "rank": 3,
    "n": 15,
    "tier": "t2",
    "value": 533.26
  },
  "A6/front": {
    "rank": 3,
    "n": 16,
    "tier": "t2",
    "value": 0.41
  },
  "A7/total-p95": {
    "rank": 2,
    "n": 13,
    "tier": "t2",
    "value": 969.78
  },
  "A10/mb-per-thread": {
    "rank": 1,
    "n": 14,
    "tier": "t1",
    "value": 2.58
  },
  "B1/total": {
    "rank": 1,
    "n": 15,
    "tier": "t1",
    "value": 11720.49
  },
  "B3/total": {
    "rank": 1,
    "n": 15,
    "tier": "t1",
    "value": 53862.06
  }
} as Record<MetricKey, CellScore>,
};

export const ADEMARK_REFERENCE_ROWS: readonly ReferenceRow[] = [
  {
    id: "bare-cli-mac",
    name: "Bare CLI (ADEMark Mac)",
    detail: "Apple M5 Pro · Claude 2.1.308",
    values: {
  "A1/cold": 0.77,
  "A2/relaunch": 0.33,
  "A3/default-mode": 341.73,
  "A4/total": 265.71,
  "A8/p95": 83.14,
  "A11/open": 225.43,
  "A5/total": 873.15,
  "A6/front": 0.38,
  "A7/total-p95": 1776.98,
  "A10/mb-per-thread": 22.5,
  "B1/total": 72656,
  "B3/total": 155014
},
  },
  {
    id: "bare-cli-linux",
    name: "Bare CLI (Local Linux)",
    detail: "Ryzen 7 8745HS · Claude 2.1.337",
    values: {
  "A1/cold": 0.26,
  "A2/relaunch": 0.27,
  "A3/default-mode": 267.46,
  "A4/total": 322.14,
  "A8/p95": 2.7,
  "A11/open": 565.33,
  "A5/total": 866.23,
  "A6/front": 0.67,
  "A7/total-p95": 917.83,
  "A10/mb-per-thread": 134.51,
  "B1/total": 40920,
  "B3/total": 130079
},
  },
];

export const ADEMARK_OG_HIGHLIGHTS = [
  { label: "Hello tokens (B1)", roder: "6.6K", note: "#1 of 15  (11.7K norm)" },
  { label: "Real prompt (B3)", roder: "45.2K", note: "#1 of 15  (53.9K norm)" },
  { label: "Long thread 2K (A11)", roder: "16 ms", note: "#1 of 14  (363 DOM nodes)" },
  { label: "New thread (A3)", roder: "46 ms", note: "#1 of 12  (59 ms norm)" },
  { label: "Relaunch (A2)", roder: "0.54 s", note: "#1 of 14  (0.58 s cold)" },
  { label: "Typing lag p95 (A8)", roder: "37 ms", note: "#1 of 14  (5 agents live)" },
] as const;

export const ademarkImageAlt =
  "Roder Desktop v0.1.37 on ADEMark v2: #1 of 16 ADEs raw (8 firsts, 4 top-third, 0 middle or bottom third) and #1 host-normalized (6 firsts, 6 top-third, 0 middle or bottom third). " +
  "Hello took 6.6K tokens, real prompt took 45.2K tokens, 2,000-item thread open took 16 ms, relaunch took 0.54 s, and typing lag p95 was 37 ms.";
