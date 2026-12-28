import { Chip } from '@mui/material';

export interface SubtleKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleKeywordChip({ label = 'SubtleKeywordChip', onDelete }: SubtleKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
