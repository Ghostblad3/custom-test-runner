import { Chip } from '@mui/material';

export interface BorderedPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedPriorityChip({ label = 'BorderedPriorityChip', onDelete }: BorderedPriorityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
