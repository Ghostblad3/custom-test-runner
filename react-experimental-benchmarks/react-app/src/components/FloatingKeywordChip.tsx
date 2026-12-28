import { Chip } from '@mui/material';

export interface FloatingKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingKeywordChip({ label = 'FloatingKeywordChip', onDelete }: FloatingKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
