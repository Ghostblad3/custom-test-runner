import { Chip } from '@mui/material';

export interface PrimaryPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryPriorityChip({ label = 'PrimaryPriorityChip', onDelete }: PrimaryPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
