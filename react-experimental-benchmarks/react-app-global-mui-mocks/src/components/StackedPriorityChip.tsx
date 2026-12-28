import { Chip } from '@mui/material';

export interface StackedPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedPriorityChip({ label = 'StackedPriorityChip', onDelete }: StackedPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
