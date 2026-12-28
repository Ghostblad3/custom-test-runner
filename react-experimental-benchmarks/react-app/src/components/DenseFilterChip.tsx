import { Chip } from '@mui/material';

export interface DenseFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseFilterChip({ label = 'DenseFilterChip', onDelete }: DenseFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
