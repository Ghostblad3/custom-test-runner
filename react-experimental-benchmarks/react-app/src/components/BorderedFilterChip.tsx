import { Chip } from '@mui/material';

export interface BorderedFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedFilterChip({ label = 'BorderedFilterChip', onDelete }: BorderedFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
