import { Chip } from '@mui/material';
import { Heavy0346 } from '../barrel-components';

export interface BorderedTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedTagChip({ label = 'BorderedTagChip', onDelete }: BorderedTagChipProps) {
  return (
    <>
      <Heavy0346 />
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
