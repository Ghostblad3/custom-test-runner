import { Chip } from '@mui/material';

export interface BorderedStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedStatusChip({ label = 'BorderedStatusChip', onDelete }: BorderedStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
