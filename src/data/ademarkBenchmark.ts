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
    "id": "super-engineering",
    "name": "super.engineering",
    "stack": "Rust",
    "overallRank": 1,
    "measured": 12,
    "t1": 4,
    "t2": 5,
    "t3": 3,
    "t4": 0,
    "avgSpeedRank": 3.5,
    "avgWeightTokensRank": 3.17,
    "cells": {
      "A1/cold": {
        "value": 1.5,
        "rank": 2,
        "tier": "t2"
      },
      "A2/relaunch": {
        "value": 0.57,
        "rank": 1,
        "tier": "t1"
      },
      "A3/default-mode": {
        "value": 236,
        "rank": 6,
        "tier": "t3"
      },
      "A4/total": {
        "value": 287,
        "rank": 4,
        "tier": "t2"
      },
      "A8/p95": {
        "value": 70,
        "rank": 6,
        "tier": "t3"
      },
      "A11/open": {
        "value": 59,
        "rank": 2,
        "tier": "t2"
      },
      "A5/total": {
        "value": 119,
        "rank": 1,
        "tier": "t1"
      },
      "A6/front": {
        "value": 0.16,
        "rank": 1,
        "tier": "t1"
      },
      "A7/total-p95": {
        "value": 824,
        "rank": 1,
        "tier": "t1"
      },
      "A10/mb-per-thread": {
        "value": 6.8,
        "rank": 5,
        "tier": "t2"
      },
      "B1/total": {
        "value": 34532,
        "rank": 4,
        "tier": "t2"
      },
      "B3/total": {
        "value": 111504,
        "rank": 7,
        "tier": "t3"
      }
    }
  },
  {
    "id": "roder-desktop",
    "name": "Roder Desktop",
    "stack": "Electron + Rust",
    "overallRank": 2,
    "measured": 12,
    "t1": 3,
    "t2": 6,
    "t3": 3,
    "t4": 0,
    "avgSpeedRank": 2.33,
    "avgWeightTokensRank": 5.17,
    "cells": {
      "A1/cold": {
        "value": 0.81,
        "rank": 1,
        "tier": "t1"
      },
      "A2/relaunch": {
        "value": 0.63,
        "rank": 3,
        "tier": "t2"
      },
      "A3/default-mode": {
        "value": 53,
        "rank": 1,
        "tier": "t1"
      },
      "A4/total": {
        "value": 599,
        "rank": 5,
        "tier": "t2"
      },
      "A8/p95": {
        "value": 47,
        "rank": 3,
        "tier": "t2"
      },
      "A11/open": {
        "value": 40,
        "rank": 1,
        "tier": "t1"
      },
      "A5/total": {
        "value": 592,
        "rank": 3,
        "tier": "t2"
      },
      "A6/front": {
        "value": 0.83,
        "rank": 7,
        "tier": "t3"
      },
      "A7/total-p95": {
        "value": 1401,
        "rank": 2,
        "tier": "t2"
      },
      "A10/mb-per-thread": {
        "value": 6.5,
        "rank": 4,
        "tier": "t2"
      },
      "B1/total": {
        "value": 37679,
        "rank": 7,
        "tier": "t3"
      },
      "B3/total": {
        "value": 117853,
        "rank": 8,
        "tier": "t3"
      }
    }
  },
  {
    "id": "paseo",
    "name": "Paseo",
    "stack": "Electron",
    "overallRank": 3,
    "measured": 12,
    "t1": 3,
    "t2": 0,
    "t3": 6,
    "t4": 3,
    "avgSpeedRank": 8.33,
    "avgWeightTokensRank": 5.17,
    "cells": {
      "A1/cold": {
        "value": 4.32,
        "rank": 13,
        "tier": "t4"
      },
      "A2/relaunch": {
        "value": 3.15,
        "rank": 13,
        "tier": "t4"
      },
      "A3/default-mode": {
        "value": 292,
        "rank": 10,
        "tier": "t4"
      },
      "A4/total": {
        "value": 626,
        "rank": 6,
        "tier": "t3"
      },
      "A8/p95": {
        "value": 45,
        "rank": 1,
        "tier": "t1"
      },
      "A11/open": {
        "value": 151,
        "rank": 7,
        "tier": "t3"
      },
      "A5/total": {
        "value": 1286,
        "rank": 7,
        "tier": "t3"
      },
      "A6/front": {
        "value": 0.87,
        "rank": 8,
        "tier": "t3"
      },
      "A7/total-p95": {
        "value": 2205,
        "rank": 6,
        "tier": "t3"
      },
      "A10/mb-per-thread": {
        "value": 12.5,
        "rank": 8,
        "tier": "t3"
      },
      "B1/total": {
        "value": 19504,
        "rank": 1,
        "tier": "t1"
      },
      "B3/total": {
        "value": 67047,
        "rank": 1,
        "tier": "t1"
      }
    }
  },
  {
    "id": "diri",
    "name": "Diri",
    "stack": "Rust",
    "overallRank": 4,
    "measured": 10,
    "t1": 1,
    "t2": 5,
    "t3": 2,
    "t4": 2,
    "avgSpeedRank": 5.5,
    "avgWeightTokensRank": 6.25,
    "cells": {
      "A1/cold": {
        "value": 3.01,
        "rank": 8,
        "tier": "t3"
      },
      "A2/relaunch": {
        "value": 0.63,
        "rank": 2,
        "tier": "t2"
      },
      "A3/default-mode": {
        "value": 505,
        "rank": 11,
        "tier": "t4"
      },
      "A4/total": {
        "value": 249,
        "rank": 3,
        "tier": "t2"
      },
      "A8/p95": {
        "value": 57,
        "rank": 4,
        "tier": "t2"
      },
      "A11/open": {
        "value": 141,
        "rank": 5,
        "tier": "t2"
      },
      "A5/total": null,
      "A6/front": {
        "value": 0.78,
        "rank": 6,
        "tier": "t2"
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": {
        "value": 2.6,
        "rank": 1,
        "tier": "t1"
      },
      "B1/total": {
        "value": 36651,
        "rank": 6,
        "tier": "t3"
      },
      "B3/total": {
        "value": 163855,
        "rank": 12,
        "tier": "t4"
      }
    }
  },
  {
    "id": "orca",
    "name": "Orca",
    "stack": "Electron",
    "overallRank": 5,
    "measured": 11,
    "t1": 1,
    "t2": 2,
    "t3": 3,
    "t4": 5,
    "avgSpeedRank": 6.4,
    "avgWeightTokensRank": 9.83,
    "cells": {
      "A1/cold": {
        "value": 3.59,
        "rank": 11,
        "tier": "t4"
      },
      "A2/relaunch": {
        "value": 1.99,
        "rank": 8,
        "tier": "t3"
      },
      "A3/default-mode": null,
      "A4/total": {
        "value": 244,
        "rank": 1,
        "tier": "t1"
      },
      "A8/p95": {
        "value": 86,
        "rank": 9,
        "tier": "t3"
      },
      "A11/open": {
        "value": 75,
        "rank": 3,
        "tier": "t2"
      },
      "A5/total": {
        "value": 1647,
        "rank": 13,
        "tier": "t4"
      },
      "A6/front": {
        "value": 0.74,
        "rank": 5,
        "tier": "t2"
      },
      "A7/total-p95": {
        "value": 2779,
        "rank": 10,
        "tier": "t4"
      },
      "A10/mb-per-thread": {
        "value": 12.2,
        "rank": 7,
        "tier": "t3"
      },
      "B1/total": {
        "value": 69867,
        "rank": 13,
        "tier": "t4"
      },
      "B3/total": {
        "value": 151763,
        "rank": 11,
        "tier": "t4"
      }
    }
  },
  {
    "id": "zeron",
    "name": "Zeron",
    "stack": "Rust",
    "overallRank": 6,
    "measured": 12,
    "t1": 0,
    "t2": 10,
    "t3": 2,
    "t4": 0,
    "avgSpeedRank": 3.83,
    "avgWeightTokensRank": 3.83,
    "cells": {
      "A1/cold": {
        "value": 1.82,
        "rank": 3,
        "tier": "t2"
      },
      "A2/relaunch": {
        "value": 1.15,
        "rank": 4,
        "tier": "t2"
      },
      "A3/default-mode": {
        "value": 220,
        "rank": 3,
        "tier": "t2"
      },
      "A4/total": {
        "value": 248,
        "rank": 2,
        "tier": "t2"
      },
      "A8/p95": {
        "value": 47,
        "rank": 2,
        "tier": "t2"
      },
      "A11/open": {
        "value": 159,
        "rank": 9,
        "tier": "t3"
      },
      "A5/total": {
        "value": 791,
        "rank": 5,
        "tier": "t2"
      },
      "A6/front": {
        "value": 0.32,
        "rank": 2,
        "tier": "t2"
      },
      "A7/total-p95": {
        "value": 1512,
        "rank": 3,
        "tier": "t2"
      },
      "A10/mb-per-thread": {
        "value": 3.8,
        "rank": 2,
        "tier": "t2"
      },
      "B1/total": {
        "value": 34783,
        "rank": 5,
        "tier": "t2"
      },
      "B3/total": {
        "value": 109216,
        "rank": 6,
        "tier": "t3"
      }
    }
  },
  {
    "id": "synara",
    "name": "Synara",
    "stack": "Electron",
    "overallRank": 7,
    "measured": 12,
    "t1": 0,
    "t2": 4,
    "t3": 6,
    "t4": 2,
    "avgSpeedRank": 6.67,
    "avgWeightTokensRank": 7.83,
    "cells": {
      "A1/cold": {
        "value": 2.1,
        "rank": 4,
        "tier": "t2"
      },
      "A2/relaunch": {
        "value": 1.3,
        "rank": 5,
        "tier": "t2"
      },
      "A3/default-mode": {
        "value": 267,
        "rank": 9,
        "tier": "t4"
      },
      "A4/total": {
        "value": 675,
        "rank": 7,
        "tier": "t3"
      },
      "A8/p95": {
        "value": 74,
        "rank": 7,
        "tier": "t3"
      },
      "A11/open": {
        "value": 152,
        "rank": 8,
        "tier": "t3"
      },
      "A5/total": {
        "value": 845,
        "rank": 6,
        "tier": "t3"
      },
      "A6/front": {
        "value": 2.45,
        "rank": 10,
        "tier": "t3"
      },
      "A7/total-p95": {
        "value": 1724,
        "rank": 4,
        "tier": "t2"
      },
      "A10/mb-per-thread": {
        "value": 26.9,
        "rank": 12,
        "tier": "t4"
      },
      "B1/total": {
        "value": 38847,
        "rank": 10,
        "tier": "t3"
      },
      "B3/total": {
        "value": 99166,
        "rank": 5,
        "tier": "t2"
      }
    }
  },
  {
    "id": "cloudroom",
    "name": "Cloudroom",
    "stack": "Electron",
    "overallRank": 8,
    "measured": 9,
    "t1": 0,
    "t2": 4,
    "t3": 1,
    "t4": 4,
    "avgSpeedRank": 6.33,
    "avgWeightTokensRank": 8.33,
    "cells": {
      "A1/cold": null,
      "A2/relaunch": null,
      "A3/default-mode": null,
      "A4/total": {
        "value": 939,
        "rank": 10,
        "tier": "t4"
      },
      "A8/p95": {
        "value": 58,
        "rank": 5,
        "tier": "t2"
      },
      "A11/open": {
        "value": 126,
        "rank": 4,
        "tier": "t2"
      },
      "A5/total": {
        "value": 1343,
        "rank": 8,
        "tier": "t3"
      },
      "A6/front": {
        "value": 10.03,
        "rank": 15,
        "tier": "t4"
      },
      "A7/total-p95": {
        "value": 2908,
        "rank": 11,
        "tier": "t4"
      },
      "A10/mb-per-thread": {
        "value": 22.2,
        "rank": 10,
        "tier": "t4"
      },
      "B1/total": {
        "value": 24962,
        "rank": 3,
        "tier": "t2"
      },
      "B3/total": {
        "value": 80144,
        "rank": 3,
        "tier": "t2"
      }
    }
  },
  {
    "id": "bb",
    "name": "bb",
    "stack": "Electron",
    "overallRank": 9,
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 7,
    "t4": 3,
    "avgSpeedRank": 9.67,
    "avgWeightTokensRank": 6.33,
    "cells": {
      "A1/cold": {
        "value": 3.4,
        "rank": 10,
        "tier": "t3"
      },
      "A2/relaunch": {
        "value": 2.25,
        "rank": 10,
        "tier": "t4"
      },
      "A3/default-mode": {
        "value": 243,
        "rank": 7,
        "tier": "t3"
      },
      "A4/total": {
        "value": 696,
        "rank": 8,
        "tier": "t3"
      },
      "A8/p95": {
        "value": 94,
        "rank": 10,
        "tier": "t4"
      },
      "A11/open": {
        "value": 339,
        "rank": 13,
        "tier": "t4"
      },
      "A5/total": {
        "value": 1517,
        "rank": 10,
        "tier": "t3"
      },
      "A6/front": {
        "value": 2.49,
        "rank": 11,
        "tier": "t3"
      },
      "A7/total-p95": {
        "value": 2392,
        "rank": 7,
        "tier": "t3"
      },
      "A10/mb-per-thread": {
        "value": 10.7,
        "rank": 6,
        "tier": "t3"
      },
      "B1/total": {
        "value": 21752,
        "rank": 2,
        "tier": "t2"
      },
      "B3/total": {
        "value": 73550,
        "rank": 2,
        "tier": "t2"
      }
    }
  },
  {
    "id": "emdash",
    "name": "Emdash",
    "stack": "Electron",
    "overallRank": 10,
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 10.17,
    "avgWeightTokensRank": 9.33,
    "cells": {
      "A1/cold": {
        "value": 4.27,
        "rank": 12,
        "tier": "t4"
      },
      "A2/relaunch": {
        "value": 2.78,
        "rank": 12,
        "tier": "t4"
      },
      "A3/default-mode": {
        "value": 166,
        "rank": 2,
        "tier": "t2"
      },
      "A4/total": {
        "value": 883,
        "rank": 9,
        "tier": "t3"
      },
      "A8/p95": {
        "value": 777,
        "rank": 14,
        "tier": "t4"
      },
      "A11/open": {
        "value": 215,
        "rank": 12,
        "tier": "t4"
      },
      "A5/total": {
        "value": 2397,
        "rank": 15,
        "tier": "t4"
      },
      "A6/front": {
        "value": 1.92,
        "rank": 9,
        "tier": "t3"
      },
      "A7/total-p95": {
        "value": 3383,
        "rank": 12,
        "tier": "t4"
      },
      "A10/mb-per-thread": {
        "value": 4.4,
        "rank": 3,
        "tier": "t2"
      },
      "B1/total": {
        "value": 38619,
        "rank": 8,
        "tier": "t3"
      },
      "B3/total": {
        "value": 125274,
        "rank": 9,
        "tier": "t3"
      }
    }
  },
  {
    "id": "monocode",
    "name": "MonoCode",
    "stack": "Tauri",
    "overallRank": 11,
    "measured": 12,
    "t1": 0,
    "t2": 2,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 10.83,
    "avgWeightTokensRank": 7.83,
    "cells": {
      "A1/cold": {
        "value": 4.65,
        "rank": 14,
        "tier": "t4"
      },
      "A2/relaunch": {
        "value": 2.31,
        "rank": 11,
        "tier": "t4"
      },
      "A3/default-mode": {
        "value": 261,
        "rank": 8,
        "tier": "t3"
      },
      "A4/total": {
        "value": 1169,
        "rank": 11,
        "tier": "t4"
      },
      "A8/p95": {
        "value": 95,
        "rank": 11,
        "tier": "t4"
      },
      "A11/open": {
        "value": 165,
        "rank": 10,
        "tier": "t4"
      },
      "A5/total": {
        "value": 783,
        "rank": 4,
        "tier": "t2"
      },
      "A6/front": {
        "value": 3.8,
        "rank": 13,
        "tier": "t4"
      },
      "A7/total-p95": {
        "value": 2490,
        "rank": 8,
        "tier": "t3"
      },
      "A10/mb-per-thread": {
        "value": 13.8,
        "rank": 9,
        "tier": "t3"
      },
      "B1/total": {
        "value": 38623,
        "rank": 9,
        "tier": "t3"
      },
      "B3/total": {
        "value": 85384,
        "rank": 4,
        "tier": "t2"
      }
    }
  },
  {
    "id": "t3code",
    "name": "T3 Code",
    "stack": "Electron",
    "overallRank": 12,
    "measured": 12,
    "t1": 0,
    "t2": 1,
    "t3": 5,
    "t4": 6,
    "avgSpeedRank": 10,
    "avgWeightTokensRank": 9.67,
    "cells": {
      "A1/cold": {
        "value": 3.13,
        "rank": 9,
        "tier": "t3"
      },
      "A2/relaunch": {
        "value": 2.09,
        "rank": 9,
        "tier": "t3"
      },
      "A3/default-mode": {
        "value": 236,
        "rank": 5,
        "tier": "t3"
      },
      "A4/total": {
        "value": 1691,
        "rank": 13,
        "tier": "t4"
      },
      "A8/p95": {
        "value": 365,
        "rank": 13,
        "tier": "t4"
      },
      "A11/open": {
        "value": 186,
        "rank": 11,
        "tier": "t4"
      },
      "A5/total": {
        "value": 1386,
        "rank": 9,
        "tier": "t3"
      },
      "A6/front": {
        "value": 3.19,
        "rank": 12,
        "tier": "t4"
      },
      "A7/total-p95": {
        "value": 1786,
        "rank": 5,
        "tier": "t2"
      },
      "A10/mb-per-thread": {
        "value": 25.6,
        "rank": 11,
        "tier": "t4"
      },
      "B1/total": {
        "value": 48263,
        "rank": 11,
        "tier": "t4"
      },
      "B3/total": {
        "value": 132778,
        "rank": 10,
        "tier": "t3"
      }
    }
  },
  {
    "id": "superset",
    "name": "Paradev",
    "stack": "Electron",
    "overallRank": 13,
    "measured": 11,
    "t1": 0,
    "t2": 1,
    "t3": 4,
    "t4": 6,
    "avgSpeedRank": 7.2,
    "avgWeightTokensRank": 12.67,
    "cells": {
      "A1/cold": {
        "value": 2.9,
        "rank": 6,
        "tier": "t3"
      },
      "A2/relaunch": null,
      "A3/default-mode": {
        "value": 220,
        "rank": 4,
        "tier": "t2"
      },
      "A4/total": {
        "value": 1654,
        "rank": 12,
        "tier": "t4"
      },
      "A8/p95": {
        "value": 75,
        "rank": 8,
        "tier": "t3"
      },
      "A11/open": {
        "value": 148,
        "rank": 6,
        "tier": "t3"
      },
      "A5/total": {
        "value": 1528,
        "rank": 11,
        "tier": "t4"
      },
      "A6/front": {
        "value": 5.3,
        "rank": 14,
        "tier": "t4"
      },
      "A7/total-p95": {
        "value": 2633,
        "rank": 9,
        "tier": "t3"
      },
      "A10/mb-per-thread": {
        "value": 33,
        "rank": 14,
        "tier": "t4"
      },
      "B1/total": {
        "value": 120417,
        "rank": 15,
        "tier": "t4"
      },
      "B3/total": {
        "value": 189333,
        "rank": 13,
        "tier": "t4"
      }
    }
  },
  {
    "id": "traycer",
    "name": "Traycer",
    "stack": "Electron",
    "overallRank": 14,
    "measured": 12,
    "t1": 0,
    "t2": 0,
    "t3": 0,
    "t4": 12,
    "avgSpeedRank": 13.5,
    "avgWeightTokensRank": 13.67,
    "cells": {
      "A1/cold": {
        "value": 11.51,
        "rank": 15,
        "tier": "t4"
      },
      "A2/relaunch": {
        "value": 4.55,
        "rank": 14,
        "tier": "t4"
      },
      "A3/default-mode": {
        "value": 670,
        "rank": 12,
        "tier": "t4"
      },
      "A4/total": {
        "value": 1702,
        "rank": 14,
        "tier": "t4"
      },
      "A8/p95": {
        "value": 107,
        "rank": 12,
        "tier": "t4"
      },
      "A11/open": {
        "value": 1053,
        "rank": 14,
        "tier": "t4"
      },
      "A5/total": {
        "value": 1814,
        "rank": 14,
        "tier": "t4"
      },
      "A6/front": {
        "value": 34.9,
        "rank": 16,
        "tier": "t4"
      },
      "A7/total-p95": {
        "value": 4597,
        "rank": 13,
        "tier": "t4"
      },
      "A10/mb-per-thread": {
        "value": 30.9,
        "rank": 13,
        "tier": "t4"
      },
      "B1/total": {
        "value": 66784,
        "rank": 12,
        "tier": "t4"
      },
      "B3/total": {
        "value": 278315,
        "rank": 14,
        "tier": "t4"
      }
    }
  },
  {
    "id": "capy",
    "name": "Capy",
    "stack": "Electron",
    "overallRank": null,
    "measured": 4,
    "t1": 0,
    "t2": 2,
    "t3": 2,
    "t4": 0,
    "avgSpeedRank": 7,
    "avgWeightTokensRank": 2.5,
    "cells": {
      "A1/cold": {
        "value": 2.93,
        "rank": 7,
        "tier": "t3"
      },
      "A2/relaunch": {
        "value": 1.89,
        "rank": 7,
        "tier": "t3"
      },
      "A3/default-mode": null,
      "A4/total": null,
      "A8/p95": null,
      "A11/open": null,
      "A5/total": {
        "value": 365,
        "rank": 2,
        "tier": "t2"
      },
      "A6/front": {
        "value": 0.56,
        "rank": 3,
        "tier": "t2"
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": null,
      "B1/total": null,
      "B3/total": null
    }
  },
  {
    "id": "claude-desktop",
    "name": "Claude desktop",
    "stack": "Electron",
    "overallRank": null,
    "measured": 6,
    "t1": 0,
    "t2": 2,
    "t3": 1,
    "t4": 3,
    "avgSpeedRank": 5.5,
    "avgWeightTokensRank": 11.25,
    "cells": {
      "A1/cold": {
        "value": 2.49,
        "rank": 5,
        "tier": "t2"
      },
      "A2/relaunch": {
        "value": 1.49,
        "rank": 6,
        "tier": "t3"
      },
      "A3/default-mode": null,
      "A4/total": null,
      "A8/p95": null,
      "A11/open": null,
      "A5/total": {
        "value": 1531,
        "rank": 12,
        "tier": "t4"
      },
      "A6/front": {
        "value": 0.7,
        "rank": 4,
        "tier": "t2"
      },
      "A7/total-p95": null,
      "A10/mb-per-thread": null,
      "B1/total": {
        "value": 76174,
        "rank": 14,
        "tier": "t4"
      },
      "B3/total": {
        "value": 370596,
        "rank": 15,
        "tier": "t4"
      }
    }
  }
];

export const RODER_NORMALIZED = {
  overallRank: 3,
  t1: 2,
  t2: 8,
  t3: 1,
  t4: 1,
  avgSpeedRank: 2.83,
  avgWeightTokensRank: 5.67,
  cells: {
  "A1/cold": {
    "value": 2.39,
    "rank": 4,
    "tier": "t2"
  },
  "A2/relaunch": {
    "value": 0.77,
    "rank": 3,
    "tier": "t2"
  },
  "A3/default-mode": {
    "value": 68,
    "rank": 1,
    "tier": "t1"
  },
  "A4/total": {
    "value": 494,
    "rank": 5,
    "tier": "t2"
  },
  "A8/p95": {
    "value": 47,
    "rank": 3,
    "tier": "t2"
  },
  "A11/open": {
    "value": 40,
    "rank": 1,
    "tier": "t1"
  },
  "A5/total": {
    "value": 597,
    "rank": 3,
    "tier": "t2"
  },
  "A6/front": {
    "value": 0.47,
    "rank": 3,
    "tier": "t2"
  },
  "A7/total-p95": {
    "value": 1412,
    "rank": 2,
    "tier": "t2"
  },
  "A10/mb-per-thread": {
    "value": 6.5,
    "rank": 4,
    "tier": "t2"
  },
  "B1/total": {
    "value": 66952,
    "rank": 12,
    "tier": "t4"
  },
  "B3/total": {
    "value": 140508,
    "rank": 10,
    "tier": "t3"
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
  "A3/default-mode": 342,
  "A4/total": 266,
  "A8/p95": 83,
  "A11/open": 225,
  "A5/total": 873,
  "A6/front": 0.38,
  "A7/total-p95": 1777,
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
  "A3/default-mode": 267,
  "A4/total": 322,
  "A8/p95": 3,
  "A11/open": 565,
  "A5/total": 866,
  "A6/front": 0.67,
  "A7/total-p95": 918,
  "A10/mb-per-thread": 134.5,
  "B1/total": 40889,
  "B3/total": 130020
},
  },
];

export const ADEMARK_OG_HIGHLIGHTS = [
  { label: "New thread (A3)", roder: "53 ms", note: "#1 of 12  (68 ms norm)" },
  { label: "Long thread 2K (A11)", roder: "40 ms", note: "#1 of 14  (0 scroll drops)" },
  { label: "Typing lag p95 (A8)", roder: "47 ms", note: "#3 of 14  (5 agents live)" },
  { label: "At rest, 5 threads (A5)", roder: "592 MB", note: "#3 of 15  (0 MB idle agents)" },
  { label: "Under load p95 (A7)", roder: "1,401 MB", note: "#2 of 13  (5 streams live)" },
  { label: "Hello tokens (B1)", roder: "37.7K", note: "-7.9% vs local Bare CLI" },
] as const;

export const ademarkImageAlt =
  "Roder Desktop v0.1.34 on ADEMark v2: #2 of 16 ADEs raw and #3 host-normalized, with the fastest average speed rank (2.33). " +
  "New thread took 53 ms, long thread open took 40 ms, at-rest memory was 592 MB, and under-load p95 memory was 1,401 MB.";
