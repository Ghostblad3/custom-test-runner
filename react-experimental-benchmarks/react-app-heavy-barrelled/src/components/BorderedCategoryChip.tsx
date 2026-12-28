import { Chip } from '@mui/material';
import { Heavy0625 } from '../barrel-components';

export interface BorderedCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedCategoryChip({ label = 'BorderedCategoryChip', onDelete }: BorderedCategoryChipProps) {
  return (
    <>
      <Heavy0625 />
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
