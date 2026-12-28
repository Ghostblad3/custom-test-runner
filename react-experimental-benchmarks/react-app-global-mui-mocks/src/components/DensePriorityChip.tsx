import { Chip } from '@mui/material';

export interface DensePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DensePriorityChip({ label = 'DensePriorityChip', onDelete }: DensePriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
