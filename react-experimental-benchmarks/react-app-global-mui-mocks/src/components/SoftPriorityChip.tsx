import { Chip } from '@mui/material';

export interface SoftPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftPriorityChip({ label = 'SoftPriorityChip', onDelete }: SoftPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
