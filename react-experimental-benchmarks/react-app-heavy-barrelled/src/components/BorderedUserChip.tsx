import { Chip } from '@mui/material';
import { Heavy0832 } from '../barrel-components';

export interface BorderedUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedUserChip({ label = 'BorderedUserChip', onDelete }: BorderedUserChipProps) {
  return (
    <>
      <Heavy0832 />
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
