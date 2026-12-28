import { Chip } from '@mui/material';
import { Heavy0181 } from '../barrel-components';

export interface GhostKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostKeywordChip({ label = 'GhostKeywordChip', onDelete }: GhostKeywordChipProps) {
  return (
    <>
      <Heavy0181 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
