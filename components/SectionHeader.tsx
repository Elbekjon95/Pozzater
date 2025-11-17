

import React from 'react';
import { useTranslation } from '../useTranslation'; // Import useTranslation

interface SectionHeaderProps {
  titleKey: string; // Changed to titleKey
  subtitleKey: string; // Changed to subtitleKey
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ titleKey, subtitleKey }) => {
  const { t } = useTranslation(); // Use the translation hook

  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl md:text-5xl font-extrabold text-emerald-700 tracking-tight leading-tight mb-4">
        {t(titleKey)}
      </h2>
      <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
        {t(subtitleKey)}
      </p>
    </div>
  );
};

export default SectionHeader;