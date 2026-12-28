import { Chip } from '@mui/material';

export interface StackedStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedStatusChip({ label = 'StackedStatusChip', onDelete }: StackedStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
