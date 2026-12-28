import { Chip } from '@mui/material';

export interface SoftEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftEmailChip({ label = 'SoftEmailChip', onDelete }: SoftEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
