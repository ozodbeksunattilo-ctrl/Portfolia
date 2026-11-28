// Brand logos from @lobehub/icons-static-svg (official AI brand logo set), shown on white app-icon tiles.
// `*-color.svg` are the full-colour marks; brands whose official mark is
// monochrome (OpenAI, Cursor, Copilot, Windsurf, v0, Manus, OpenCode) set `mono`
// and are drawn in black via a CSS mask.
import claude from "../assets/brands/claude-color.svg";
import codex from "../assets/brands/codex-color.svg";
import opencode from "../assets/brands/opencode.svg";
import deepseek from "../assets/brands/deepseek-color.svg";
import antigravity from "../assets/brands/antigravity-color.svg";
import cursor from "../assets/brands/cursor.svg";
import manus from "../assets/brands/manus.svg";
import openai from "../assets/brands/openai.svg";
import gemini from "../assets/brands/gemini-color.svg";
import perplexity from "../assets/brands/perplexity-color.svg";
import githubcopilot from "../assets/brands/githubcopilot.svg";
import windsurf from "../assets/brands/windsurf.svg";
import v0 from "../assets/brands/v0.svg";
import lovable from "../assets/brands/lovable-color.svg";
import replit from "../assets/brands/replit-color.svg";

export const aiTools = {
  claude: { name: "Claude", logo: claude },
  codex: { name: "OpenAI Codex", logo: codex },
  opencode: { name: "OpenCode", logo: opencode, mono: true },
  deepseek: { name: "DeepSeek", logo: deepseek },
  antigravity: { name: "Google Antigravity", logo: antigravity },
  cursor: { name: "Cursor", logo: cursor, mono: true },
  manus: { name: "Manus", logo: manus, mono: true },
  chatgpt: { name: "ChatGPT", logo: openai, mono: true },
  gemini: { name: "Google Gemini", logo: gemini },
  perplexity: { name: "Perplexity", logo: perplexity },
  copilot: { name: "GitHub Copilot", logo: githubcopilot, mono: true },
  windsurf: { name: "Windsurf", logo: windsurf, mono: true },
  v0: { name: "v0", logo: v0, mono: true },
  lovable: { name: "Lovable", logo: lovable },
  replit: { name: "Replit", logo: replit },
};

// Two marquee rows moving in opposite directions
export const marqueeRows = [
  ["claude", "codex", "cursor", "chatgpt", "gemini", "deepseek", "perplexity", "manus"],
  ["antigravity", "copilot", "windsurf", "opencode", "v0", "lovable", "replit"],
];

// Tools grouped by the kind of work they do (category titles are translated)
export const toolGroups = [
  { id: "think", tools: ["claude", "chatgpt", "gemini", "deepseek", "perplexity"] },
  { id: "agents", tools: ["codex", "opencode", "antigravity", "manus"] },
  { id: "editor", tools: ["cursor", "copilot", "windsurf"] },
  { id: "prototype", tools: ["v0", "lovable", "replit"] },
];
