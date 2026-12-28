import { Chip } from '@mui/material';

export interface PrimaryFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryFilterChip({ label = 'PrimaryFilterChip', onDelete }: PrimaryFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
