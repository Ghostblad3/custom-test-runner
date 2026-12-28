import { Chip } from '@mui/material';
import { Heavy0879 } from '../barrel-components';

export interface BorderedGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedGenreChip({ label = 'BorderedGenreChip', onDelete }: BorderedGenreChipProps) {
  return (
    <>
      <Heavy0879 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
