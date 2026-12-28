import { Chip } from '@mui/material';

export interface InlinePriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlinePriorityChip({ label = 'InlinePriorityChip', onDelete }: InlinePriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
