import { Chip } from '@mui/material';
import { Heavy0685 } from '../barrel-components';

export interface BorderedCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedCityChip({ label = 'BorderedCityChip', onDelete }: BorderedCityChipProps) {
  return (
    <>
      <Heavy0685 />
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
