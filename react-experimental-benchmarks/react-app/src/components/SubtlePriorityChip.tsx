import { Chip } from '@mui/material';

export interface SubtlePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtlePriorityChip({ label = 'SubtlePriorityChip', onDelete }: SubtlePriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
