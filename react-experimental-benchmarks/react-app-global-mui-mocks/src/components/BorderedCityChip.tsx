import { Chip } from '@mui/material';

export interface BorderedCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedCityChip({ label = 'BorderedCityChip', onDelete }: BorderedCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
