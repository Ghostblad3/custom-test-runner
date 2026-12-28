import { Chip } from '@mui/material';
import { Heavy0523 } from '../barrel-components';

export interface BorderedKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedKeywordChip({ label = 'BorderedKeywordChip', onDelete }: BorderedKeywordChipProps) {
  return (
    <>
      <Heavy0523 />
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
