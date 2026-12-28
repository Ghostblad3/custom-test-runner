import { Chip } from '@mui/material';
import { Heavy0062 } from '../barrel-components';

export interface BorderedEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedEmailChip({ label = 'BorderedEmailChip', onDelete }: BorderedEmailChipProps) {
  return (
    <>
      <Heavy0062 />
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
