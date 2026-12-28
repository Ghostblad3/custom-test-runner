import { Chip } from '@mui/material';
import { Heavy0595 } from '../barrel-components';

export interface BorderedRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedRegionChip({ label = 'BorderedRegionChip', onDelete }: BorderedRegionChipProps) {
  return (
    <>
      <Heavy0595 />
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
