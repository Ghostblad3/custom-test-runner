import { Chip } from '@mui/material';

export interface BorderedColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedColorChip({ label = 'BorderedColorChip', onDelete }: BorderedColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
