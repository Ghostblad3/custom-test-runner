import { Chip } from '@mui/material';

export interface GhostKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostKeywordChip({ label = 'GhostKeywordChip', onDelete }: GhostKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
