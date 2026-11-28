// Click-to-explore behavior for .interactive-diagram components (architecture, turn flow, extension kernel).
type PostHogLike = {
  capture: (event: string, properties: Record<string, string>) => void;
  captureLog: (log: { body: string; level: "info"; attributes: Record<string, string> }) => void;
};

const setActiveDiagramNode = (diagram: HTMLElement, target: string) => {
  diagram.dataset.active = target;
  diagram.querySelectorAll<HTMLElement>(".diagram-node").forEach((node) => {
    node.setAttribute("aria-pressed", String(node.dataset.target === target));
  });
  diagram.querySelectorAll<HTMLElement>(".diagram-detail").forEach((detail) => {
    detail.classList.toggle("is-active", detail.dataset.detail === target);
  });
};

document.querySelectorAll<HTMLElement>(".interactive-diagram").forEach((diagram) => {
  const initial = diagram.dataset.active;
  if (initial) setActiveDiagramNode(diagram, initial);

  diagram.addEventListener("click", (event) => {
    const node = event.target instanceof Element ? event.target.closest(".diagram-node") : null;
    if (!(node instanceof HTMLElement) || !node.dataset.target) return;
    setActiveDiagramNode(diagram, node.dataset.target);

    const posthog = (window as Window & { posthog?: PostHogLike }).posthog;
    const diagramName = diagram.dataset.analyticsDiagram || "unknown";
    posthog?.capture("diagram_explored", { diagram: diagramName, selected_item: node.dataset.target });
    posthog?.captureLog({
      body: "architecture diagram explored",
      level: "info",
      attributes: { diagram: diagramName, selected_item: node.dataset.target },
    });
  });
});
