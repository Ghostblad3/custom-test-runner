import { Chip } from '@mui/material';

export interface SoftColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftColorChip({ label = 'SoftColorChip', onDelete }: SoftColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
