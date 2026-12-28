import { Chip } from '@mui/material';
import { Heavy0432 } from '../barrel-components';

export interface BorderedPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedPriorityChip({ label = 'BorderedPriorityChip', onDelete }: BorderedPriorityChipProps) {
  return (
    <>
      <Heavy0432 />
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
