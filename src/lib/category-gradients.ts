export const categoryGradients: Record<string, string> = {
  electronics: "from-blue-500/[0.08] via-cyan-500/[0.04] to-transparent",
  fashion: "from-pink-500/[0.08] via-rose-500/[0.04] to-transparent",
  beauty: "from-purple-500/[0.08] via-violet-500/[0.04] to-transparent",
  home: "from-amber-500/[0.08] via-orange-500/[0.04] to-transparent",
  sports: "from-green-500/[0.08] via-emerald-500/[0.04] to-transparent",
  food: "from-red-500/[0.08] via-rose-500/[0.04] to-transparent",
  health: "from-teal-500/[0.08] via-cyan-500/[0.04] to-transparent",
  toys: "from-yellow-500/[0.08] via-amber-500/[0.04] to-transparent",
};

export function getCategoryGradient(category: string): string {
  return categoryGradients[category] ?? "from-white/[0.04] to-transparent";
}
