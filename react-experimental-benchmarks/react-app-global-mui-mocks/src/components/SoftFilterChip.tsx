import { Chip } from '@mui/material';

export interface SoftFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftFilterChip({ label = 'SoftFilterChip', onDelete }: SoftFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
