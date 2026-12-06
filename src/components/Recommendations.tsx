import { BookOpen, Scale, FolderTree, Gavel, Lightbulb } from 'lucide-react';

export interface RecommendationData {
  relatedActs?: string[];
  relatedSections?: string[];
  relatedLegalTopics?: string[];
  relatedCourtProcedures?: string[];
}

interface RecommendationsProps {
  data: RecommendationData;
  onTopicClick?: (topic: string) => void;
  compact?: boolean;
}

export default function Recommendations({ data, onTopicClick, compact = false }: RecommendationsProps) {
  const groups = [
    { key: 'relatedActs', label: 'Related Acts', icon: BookOpen, items: data.relatedActs },
    { key: 'relatedSections', label: 'Related Sections', icon: Scale, items: data.relatedSections },
    { key: 'relatedLegalTopics', label: 'Related Legal Topics', icon: FolderTree, items: data.relatedLegalTopics },
    { key: 'relatedCourtProcedures', label: 'Related Court Procedures', icon: Gavel, items: data.relatedCourtProcedures },
  ].filter((g) => g.items && g.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <div className={`rounded-2xl border border-gold-500/10 bg-gradient-to-br from-white/[0.03] to-white/[0.01] backdrop-blur-xl ${compact ? 'p-3' : 'p-5'}`}>
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-xl bg-gold-500/10 border border-gold-500/15 flex items-center justify-center">
          <Lightbulb size={14} className="text-gold-400" />
        </div>
        <h4 className="text-xs font-semibold text-gold-400 uppercase tracking-wider">AI Recommendations</h4>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {groups.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.key} className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
              <div className="flex items-center gap-1.5 mb-2.5">
                <Icon size={12} className="text-gold-500" />
                <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{g.label}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.items!.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => onTopicClick?.(item)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-gray-300 hover:bg-gold-500/10 hover:text-gold-300 hover:border-gold-500/20 transition-all duration-300 text-left"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
