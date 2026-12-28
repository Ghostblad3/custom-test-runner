import { Chip } from '@mui/material';

export interface LargePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargePriorityChip({ label = 'LargePriorityChip', onDelete }: LargePriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
