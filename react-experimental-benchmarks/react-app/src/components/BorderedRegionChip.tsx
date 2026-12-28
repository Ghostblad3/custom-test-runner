import { Chip } from '@mui/material';

export interface BorderedRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedRegionChip({ label = 'BorderedRegionChip', onDelete }: BorderedRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
