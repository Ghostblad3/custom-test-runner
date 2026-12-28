import { Chip } from '@mui/material';
import { Heavy0772 } from '../barrel-components';

export interface BorderedColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedColorChip({ label = 'BorderedColorChip', onDelete }: BorderedColorChipProps) {
  return (
    <>
      <Heavy0772 />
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
