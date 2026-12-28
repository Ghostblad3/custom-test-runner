import { Chip } from '@mui/material';

export interface SoftLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftLabelChip({ label = 'SoftLabelChip', onDelete }: SoftLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
