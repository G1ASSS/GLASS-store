"use client";

import { motion } from "framer-motion";
import { Tag, Sparkles, Zap, Award, TrendingUp, Gift } from "lucide-react";

interface ProductTag {
  label: string;
  color: string;
  icon?: typeof Tag;
}

interface ProductTagsProps {
  tags: string[];
}

const tagStyles: Record<string, { color: string; icon: typeof Tag }> = {
  new: {
    color: "from-blue-500 to-cyan-500 text-white",
    icon: Sparkles,
  },
  sale: {
    color: "from-red-500 to-orange-500 text-white",
    icon: Zap,
  },
  bestseller: {
    color: "from-[#c8a97e] to-[#b8997e] text-white",
    icon: Award,
  },
  trending: {
    color: "from-purple-500 to-pink-500 text-white",
    icon: TrendingUp,
  },
  gift: {
    color: "from-green-500 to-emerald-500 text-white",
    icon: Gift,
  },
  default: {
    color: "from-gray-500 to-gray-600 text-white",
    icon: Tag,
  },
};

export function ProductTags({ tags }: ProductTagsProps) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => {
        const tagKey = tag.toLowerCase().replace(/\s+/g, "");
        const style = tagStyles[tagKey] || tagStyles.default;
        const Icon = style.icon;

        return (
          <motion.div
            key={tag}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className={`flex items-center gap-1.5 rounded-full bg-gradient-to-r ${style.color} px-3 py-1.5 text-xs font-semibold shadow-lg`}
          >
            <Icon size={12} />
            {tag}
          </motion.div>
        );
      })}
    </div>
  );
}
