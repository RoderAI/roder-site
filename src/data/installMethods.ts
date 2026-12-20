export type InstallIconName = "npm" | "homebrew" | "terminal" | "bolt";

export interface InstallOption {
  id: string;
  label: string;
  shortLabel: string;
  command: string;
  hint: string;
  icon: InstallIconName;
}

export const CLI_INSTALL_OPTIONS: InstallOption[] = [
  {
    id: "npm",
    label: "npm",
    shortLabel: "npm",
    command: "npm install -g @roderai/roder",
    hint: "Node.js · macOS & Linux",
    icon: "npm",
  },
  {
    id: "homebrew",
    label: "Homebrew",
    shortLabel: "brew",
    command: "brew install RoderAI/tap/roder",
    hint: "macOS Apple Silicon",
    icon: "homebrew",
  },
  {
    id: "curl",
    label: "Shell script",
    shortLabel: "curl",
    command: "curl -fsSL https://dl.roder.sh/install | bash",
    hint: "macOS & Linux binary",
    icon: "terminal",
  },
  {
    id: "npx",
    label: "npx",
    shortLabel: "npx",
    command: "npx --yes @roderai/roder",
    hint: "Try once without installing",
    icon: "bolt",
  },
];
