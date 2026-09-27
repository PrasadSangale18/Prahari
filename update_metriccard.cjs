const fs = require('fs');
const file = 'src/components/common/MetricCard.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace("onClick?: () => void;", "onClick?: () => void;\n  loading?: boolean;");
content = content.replace("onClick\n}) => {", "onClick,\n  loading = false\n}) => {");
content = content.replace("import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';", "import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';\nimport { Skeleton } from './Skeleton';");

const replacement = `
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
        <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {loading ? <Skeleton className="w-16 h-8" /> : value}
        </div>
        
        <div className="flex items-center gap-2">
          {loading ? (
            <Skeleton className="w-16 h-5 rounded-lg" />
          ) : trend && (
            <div className={\`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg border \${trend.startsWith('+') ? 'bg-red-500/10 text-red-500 border-red-500/20' : trend.startsWith('-') ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-100 dark:bg-dark-cardHover text-slate-600 dark:text-slate-400 border-slate-200 dark:border-dark-border'} shrink-0 whitespace-nowrap\`}>
              {trend.startsWith('+') && <TrendingUp className="w-3.5 h-3.5 shrink-0" />}
              {trend.startsWith('-') && <TrendingDown className="w-3.5 h-3.5 shrink-0" />}
              <span>{trend}</span>
            </div>
          )}
          {trendLabel && !loading && (
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{trendLabel}</span>
          )}
        </div>
      </div>
`;

const regex = /<div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">[\s\S]*?<\/div>\r?\n\s*<\/div>/;
content = content.replace(regex, replacement.trim());

fs.writeFileSync(file, content, 'utf8');
