import { Chip } from '@mui/material';
import { Heavy0185 } from '../barrel-components';

export interface BorderedFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedFilterChip({ label = 'BorderedFilterChip', onDelete }: BorderedFilterChipProps) {
  return (
    <>
      <Heavy0185 />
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
