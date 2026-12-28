import { Chip } from '@mui/material';

export interface FloatingPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingPriorityChip({ label = 'FloatingPriorityChip', onDelete }: FloatingPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
