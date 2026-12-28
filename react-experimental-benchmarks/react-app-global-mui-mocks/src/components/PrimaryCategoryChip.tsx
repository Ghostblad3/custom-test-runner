import { Chip } from '@mui/material';

export interface PrimaryCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryCategoryChip({ label = 'PrimaryCategoryChip', onDelete }: PrimaryCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
