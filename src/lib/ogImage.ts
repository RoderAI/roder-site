import { ImageResponse } from "@vercel/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cwd } from "node:process";
import { applyPatchBenchmark, ms, warmSpeedup } from "../data/applyPatchBenchmark";
import { ADEMARK_OG_HIGHLIGHTS } from "../data/ademarkBenchmark";
import {
  TERMINAL_BENCH_HEADLINE,
  TERMINAL_BENCH_OG_HIGHLIGHTS,
  TERMINAL_BENCH_SOURCE,
} from "../data/terminalBench";
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, SITE_NAME, SITE_URL, type OgImageMetadata } from "./seo";

type OgElement = {
  $$typeof: symbol;
  type: string;
  key: null;
  ref: null;
  props: Record<string, unknown>;
};

type Style = Record<string, string | number>;

const reactElement = Symbol.for("react.element");
const roderIcon = `data:image/png;base64,${readFileSync(join(cwd(), "public", "roder-icon.png")).toString("base64")}`;

function element(type: string, props: Record<string, unknown> = {}, ...children: unknown[]): OgElement {
  const style = props.style && typeof props.style === "object" ? (props.style as Style) : undefined;
  const normalizedStyle = type === "div" && style && !("display" in style)
    ? { display: "flex", ...style }
    : style;

  return {
    $$typeof: reactElement,
    type,
    key: null,
    ref: null,
    props: {
      ...props,
      ...(normalizedStyle ? { style: normalizedStyle } : {}),
      children: children.length === 1 ? children[0] : children,
    },
  };
}

function roderMark() {
  return element(
    "img",
    {
      src: roderIcon,
      width: 116,
      height: 116,
      style: {
        display: "flex",
        width: 116,
        height: 116,
        objectFit: "contain",
      },
    },
  );
}

function accentColor(accent: OgImageMetadata["accent"]) {
  if (accent === "mint") return "#66d7ad";
  if (accent === "graphite") return "#111316";
  return "#ff4d00";
}

export function renderBenchmarkOgImage(): Response {
  const orange = "#ff925f";
  const gray = "#a2a3b0";
  const panel = (style: Style, ...children: unknown[]) => element("div", { style }, ...children);
  const bar = (value: number, color: string) =>
    panel({ alignItems: "center", gap: 10 },
      panel({ width: value / 30 * 335, height: 9, background: color, borderRadius: 3 }),
      panel({ fontSize: 16, color: "#f8f7f4", lineHeight: 1 }, ms(value)),
    );

  return new ImageResponse(
    panel({
      width: "100%", height: "100%", color: "#f8f7f4", background: "#18191d",
      fontFamily: "Inter, Arial, sans-serif", flexDirection: "column", padding: "44px 54px",
      borderTop: `8px solid ${orange}`, justifyContent: "space-between",
    },
      panel({ alignItems: "center", justifyContent: "space-between" },
        panel({ alignItems: "center", gap: 14 },
          element("img", { src: roderIcon, width: 48, height: 48, style: { borderRadius: 10 } }),
          panel({ fontSize: 26, fontWeight: 700 }, "Roder"),
        ),
        panel({ fontSize: 19, color: "#d7d7de" }, "Engineering benchmark"),
      ),
      panel({ alignItems: "center", gap: 39 },
        panel({ width: 555, flexShrink: 0, flexDirection: "column", gap: 12 },
          panel({ fontSize: 23, fontWeight: 650, color: orange }, "APPLY_PATCH"),
          panel({ fontSize: 57, fontWeight: 750, letterSpacing: -3, lineHeight: 1.02 }, "Roder vs. Codex CLI"),
          panel({ color: orange, fontSize: 113, fontWeight: 800, lineHeight: 1.05, letterSpacing: -6 }, `${warmSpeedup}×`),
          panel({ fontSize: 27, color: "#e0dfe6" }, "as fast at best on real files"),
        ),
        panel({ width: 490, flexDirection: "column", borderLeft: "1px solid #43444e", paddingLeft: 30, gap: 11 },
          panel({ gap: 23, alignItems: "center", fontSize: 18 },
            panel({ color: orange, fontWeight: 700 }, "Roder executor"),
            panel({ color: gray, fontWeight: 700 }, "Codex CLI"),
          ),
          ...applyPatchBenchmark.workloads.map(({ label, warm }) =>
            panel({ flexDirection: "column", gap: 3 },
              panel({ color: "#dedee5", fontSize: 16, marginBottom: 1 }, label),
              bar(warm.roder[0], orange),
              bar(warm.codex[0], gray),
            ),
          ),
        ),
      ),
      panel({ alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #43444e", paddingTop: 18 },
        panel({ color: "#c6c6cf", fontSize: 18 }, "Warm-cache median (ms)  /  NVMe-backed Btrfs  /  Lower is better"),
        panel({ fontSize: 19, fontWeight: 700 }, "roder.sh/blog"),
      ),
    ),
    { width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
  );
}

export function renderAdemarkOgImage(): Response {
  const orange = "#ff925f";
  const mint = "#66d7ad";
  const panel = (style: Style, ...children: unknown[]) => element("div", { style }, ...children);

  return new ImageResponse(
    panel(
      {
        width: "100%",
        height: "100%",
        color: "#f8f7f4",
        background: "#18191d",
        fontFamily: "Inter, Arial, sans-serif",
        flexDirection: "column",
        padding: "44px 54px",
        borderTop: `8px solid ${orange}`,
        justifyContent: "space-between",
      },
      panel(
        { alignItems: "center", justifyContent: "space-between" },
        panel(
          { alignItems: "center", gap: 14 },
          element("img", { src: roderIcon, width: 48, height: 48, style: { borderRadius: 10 } }),
          panel({ fontSize: 26, fontWeight: 700 }, "Roder"),
        ),
        panel({ fontSize: 19, color: "#d7d7de" }, "Engineering benchmark"),
      ),
      panel(
        { alignItems: "center", gap: 38 },
        panel(
          { width: 510, flexShrink: 0, flexDirection: "column", gap: 10 },
          panel({ fontSize: 21, fontWeight: 650, color: orange }, "ADEMARK V2  ·  16 ADES"),
          panel({ fontSize: 54, fontWeight: 750, letterSpacing: -2.5, lineHeight: 1.04 }, "Roder Desktop"),
          panel(
            { alignItems: "baseline", gap: 18, marginTop: 4 },
            panel({ color: orange, fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: -5 }, "#1"),
            panel(
              { flexDirection: "column", gap: 4 },
              panel({ fontSize: 24, fontWeight: 700, color: "#f8f7f4" }, "overall raw"),
              panel({ fontSize: 20, color: "#c6c6cf" }, "#1 host-normalized"),
            ),
          ),
          panel({ fontSize: 23, color: mint, fontWeight: 650, marginTop: 6 }, "8 firsts raw  ·  0 mid/bottom"),
        ),
        panel(
          {
            width: 540,
            flexDirection: "column",
            borderLeft: "1px solid #43444e",
            paddingLeft: 32,
            gap: 13,
          },
          ...ADEMARK_OG_HIGHLIGHTS.map(({ label, roder, note }) =>
            panel(
              { justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid #2b2d34", paddingBottom: 9 },
              panel(
                { flexDirection: "column", gap: 2 },
                panel({ fontSize: 17, fontWeight: 650, color: "#f2f2f5" }, label),
                panel({ fontSize: 14, color: "#a5a7b4" }, note),
              ),
              panel({ fontSize: 24, fontWeight: 750, color: orange }, roder),
            ),
          ),
        ),
      ),
      panel(
        { alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #43444e", paddingTop: 18 },
        panel({ color: "#c6c6cf", fontSize: 18 }, "Claude Opus 5.5 (effort high)  /  Roder Desktop v0.1.37 (roder 0.4.39)"),
        panel({ fontSize: 19, fontWeight: 700 }, "roder.sh/benchmarks"),
      ),
    ),
    { width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
  );
}

export function renderTerminalBenchOgImage(): Response {
  const orange = "#ff925f";
  const mint = "#66d7ad";
  const panel = (style: Style, ...children: unknown[]) => element("div", { style }, ...children);

  return new ImageResponse(
    panel(
      {
        width: "100%",
        height: "100%",
        color: "#f8f7f4",
        background: "#18191d",
        fontFamily: "Inter, Arial, sans-serif",
        flexDirection: "column",
        padding: "44px 54px",
        borderTop: `8px solid ${mint}`,
        justifyContent: "space-between",
      },
      panel(
        { alignItems: "center", justifyContent: "space-between" },
        panel(
          { alignItems: "center", gap: 14 },
          element("img", { src: roderIcon, width: 48, height: 48, style: { borderRadius: 10 } }),
          panel({ fontSize: 26, fontWeight: 700 }, "Roder"),
        ),
        panel({ fontSize: 19, color: "#d7d7de" }, "Benchmark"),
      ),
      panel(
        { alignItems: "center", gap: 38 },
        panel(
          { width: 510, flexShrink: 0, flexDirection: "column", gap: 10 },
          panel({ fontSize: 21, fontWeight: 650, color: mint }, "TERMINAL-BENCH 4.1  ·  63 TASKS"),
          panel({ fontSize: 52, fontWeight: 750, letterSpacing: -2.2, lineHeight: 1.04 }, "Roder CLI"),
          panel(
            { alignItems: "baseline", gap: 18, marginTop: 4 },
            panel({ color: orange, fontSize: 94, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }, `#${TERMINAL_BENCH_HEADLINE.rank}`),
            panel({ color: "#f8f7f4", fontSize: 52, fontWeight: 750, lineHeight: 1, letterSpacing: -2 }, `${TERMINAL_BENCH_HEADLINE.percent}%`),
          ),
          panel(
            { fontSize: 22, color: "#d6d7e0", fontWeight: 600, marginTop: 4 },
            `${TERMINAL_BENCH_HEADLINE.passes} of ${TERMINAL_BENCH_HEADLINE.trials} tasks passed · Auto (Fable 5.2 + Astra 6.2)`,
          ),
        ),
        panel(
          {
            width: 540,
            flexDirection: "column",
            borderLeft: "1px solid #43444e",
            paddingLeft: 32,
            gap: 16,
          },
          ...TERMINAL_BENCH_OG_HIGHLIGHTS.map(({ label, value, note }) =>
            panel(
              { justifyContent: "space-between", alignItems: "baseline", borderBottom: "1px solid #2b2d34", paddingBottom: 11 },
              panel(
                { flexDirection: "column", gap: 2 },
                panel({ fontSize: 18, fontWeight: 650, color: "#f2f2f5" }, label),
                panel({ fontSize: 14, color: "#a5a7b4" }, note),
              ),
              panel({ fontSize: 26, fontWeight: 750, color: mint }, value),
            ),
          ),
        ),
      ),
      panel(
        { alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #43444e", paddingTop: 18 },
        panel({ color: "#c6c6cf", fontSize: 18 }, `Harbor ${TERMINAL_BENCH_SOURCE.harborVersion}  /  roder ${TERMINAL_BENCH_SOURCE.roderVersion}  /  auto (xhigh)`),
        panel({ fontSize: 19, fontWeight: 700 }, "roder.sh/benchmarks"),
      ),
    ),
    { width: OG_IMAGE_WIDTH, height: OG_IMAGE_HEIGHT },
  );
}

export function renderOgImage(metadata: OgImageMetadata): Response {
  const accent = accentColor(metadata.accent);
  const card = element(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "62px 72px",
        background: "#f7f8f6",
        color: "#111316",
        fontFamily: "Inter, Arial, sans-serif",
        position: "relative",
        overflow: "hidden",
      },
    },
    element("div", {
      style: {
        position: "absolute",
        left: 0,
        top: 0,
        width: "100%",
        height: 14,
        background: accent,
      },
    }),
    element("div", {
      style: {
        position: "absolute",
        right: -120,
        top: 70,
        width: 420,
        height: 420,
        border: "2px solid rgba(17, 19, 22, 0.08)",
        borderRadius: 36,
        transform: "rotate(18deg)",
      },
    }),
    element("div", {
      style: {
        position: "absolute",
        right: 110,
        bottom: 100,
        width: 220,
        height: 220,
        border: `28px solid ${accent}`,
        opacity: 0.12,
        borderRadius: 24,
        transform: "rotate(-14deg)",
      },
    }),
    element(
      "div",
      { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
      element(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 24 } },
        roderMark(),
        element(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 4 } },
          element("div", { style: { fontSize: 42, fontWeight: 800, letterSpacing: -1 } }, SITE_NAME),
          element("div", { style: { fontSize: 18, color: "rgba(17, 19, 22, 0.58)", fontWeight: 700 } }, metadata.eyebrow),
        ),
      ),
      metadata.version
        ? element(
            "div",
            {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 146,
                height: 70,
                border: `3px solid ${accent}`,
                borderRadius: 12,
                fontSize: 34,
                fontWeight: 900,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              },
            },
            `v${metadata.version}`,
          )
        : element("div", { style: { width: 146 } }),
    ),
    element(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: 26, maxWidth: 900 } },
      element(
        "div",
        {
          style: {
            fontSize: metadata.title.length > 62 ? 56 : 68,
            lineHeight: 1.02,
            fontWeight: 900,
            letterSpacing: -2,
          },
        },
        metadata.title,
      ),
      element(
        "div",
        {
          style: {
            maxWidth: 840,
            color: "rgba(17, 19, 22, 0.68)",
            fontSize: 28,
            lineHeight: 1.28,
            fontWeight: 650,
          },
        },
        metadata.description,
      ),
    ),
    element(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "rgba(17, 19, 22, 0.56)",
          fontSize: 20,
          fontWeight: 750,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        },
      },
      element("div", {}, new URL(SITE_URL).hostname),
      element("div", {}, "tools · policy · state · replay"),
    ),
  );

  return new ImageResponse(card, {
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
  });
}
