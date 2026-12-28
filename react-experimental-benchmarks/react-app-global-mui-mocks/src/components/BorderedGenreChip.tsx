import { Chip } from '@mui/material';

export interface BorderedGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedGenreChip({ label = 'BorderedGenreChip', onDelete }: BorderedGenreChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
