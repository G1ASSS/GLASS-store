"use client";

import { motion } from "framer-motion";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface Specification {
  label: string;
  value: string;
}

interface SpecificationGroup {
  title: string;
  specs: Specification[];
}

interface SpecificationsTableProps {
  groups: SpecificationGroup[];
}

export function SpecificationsTable({ groups }: SpecificationsTableProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<number>>(new Set([0]));

  const toggleGroup = (index: number) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedGroups(newExpanded);
  };

  return (
    <div className="rounded-2xl border border-[var(--g1-border)] bg-[var(--g1-card-bg)] p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
          <FileText size={20} className="text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-[var(--g1-text)]">
          Technical Specifications
        </h3>
      </div>

      <div className="space-y-3">
        {groups.map((group, groupIndex) => (
          <div
            key={groupIndex}
            className="overflow-hidden rounded-xl border border-[var(--g1-border)] bg-[var(--g1-input-bg)]"
          >
            <button
              onClick={() => toggleGroup(groupIndex)}
              className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-[var(--g1-badge-bg)]"
            >
              <h4 className="font-semibold text-[var(--g1-text)]">
                {group.title}
              </h4>
              {expandedGroups.has(groupIndex) ? (
                <ChevronUp size={18} className="text-[var(--g1-text-subtle)]" />
              ) : (
                <ChevronDown size={18} className="text-[var(--g1-text-subtle)]" />
              )}
            </button>

            {expandedGroups.has(groupIndex) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-t border-[var(--g1-border)]"
              >
                <table className="w-full">
                  <tbody>
                    {group.specs.map((spec, specIndex) => (
                      <motion.tr
                        key={specIndex}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: specIndex * 0.05 }}
                        className="border-b border-[var(--g1-border)] last:border-b-0"
                      >
                        <td className="w-1/3 px-4 py-3 text-sm font-medium text-[var(--g1-text-subtle)]">
                          {spec.label}
                        </td>
                        <td className="px-4 py-3 text-sm text-[var(--g1-text)]">
                          {spec.value}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
