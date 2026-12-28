import { Chip } from '@mui/material';

export interface CompactPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactPriorityChip({ label = 'CompactPriorityChip', onDelete }: CompactPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
