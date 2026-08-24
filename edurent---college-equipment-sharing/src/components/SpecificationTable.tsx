import React from 'react';

interface SpecificationTableProps {
  specifications: Record<string, string>;
  className?: string;
}

export const SpecificationTable: React.FC<SpecificationTableProps> = ({
  specifications,
  className = '',
}) => {
  const entries = Object.entries(specifications);

  if (entries.length === 0) {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400 italic">No technical specifications listed.</p>
    );
  }

  return (
    <div
      id="specification-table-container"
      className={`overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${className}`}
    >
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {entries.map(([key, val], idx) => (
            <tr
              key={key}
              className={`transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/80 ${
                idx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/40 dark:bg-slate-950/40'
              }`}
            >
              <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300 w-2/5 sm:w-1/3 border-r border-slate-100/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/60 font-mono text-xs">
                {key}
              </td>
              <td className="py-3 px-4 font-mono text-slate-900 dark:text-slate-100 leading-relaxed font-normal text-xs sm:text-sm">
                {val}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
