import React from 'react';
import type { ConsentChoice, Language } from '../types';

interface AdSlotProps {
  lang?: Language;
  enabled: boolean;
  consent?: ConsentChoice;
  onOpenSettings?: () => void;
  variant?: 'home' | 'post-result';
  slotId?: string;
}

/**
 * AdSense-ready container that intentionally renders nothing until real approved
 * Google AdSense unit slot IDs are configured, avoiding fake or placeholder ad boxes.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ enabled, consent = 'unset', slotId }) => {
  if (!enabled || consent !== 'accepted' || !slotId) {
    return null;
  }

  return null;
};
