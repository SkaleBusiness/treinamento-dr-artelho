import React from 'react';
import { ClinicConfig } from '../types/manual';
import { ManualPartOne } from './ManualPartOne';
import { ManualPartTwo } from './ManualPartTwo';

interface ManualDocumentViewProps {
  config: ClinicConfig;
  onJumpToChapter: (slug: string) => void;
}

export const ManualDocumentView: React.FC<ManualDocumentViewProps> = ({
  config,
  onJumpToChapter,
}) => {
  return (
    <div id="manual-pdf-root" className="max-w-[960px] mx-auto pb-16">
      <ManualPartOne config={config} onJumpToChapter={onJumpToChapter} />
      <ManualPartTwo config={config} />
    </div>
  );
};
