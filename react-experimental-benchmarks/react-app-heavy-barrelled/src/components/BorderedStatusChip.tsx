import { Chip } from '@mui/material';
import { Heavy0354 } from '../barrel-components';

export interface BorderedStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedStatusChip({ label = 'BorderedStatusChip', onDelete }: BorderedStatusChipProps) {
  return (
    <>
      <Heavy0354 />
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
