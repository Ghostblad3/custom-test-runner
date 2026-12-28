import { Chip } from '@mui/material';
import { Heavy0947 } from '../barrel-components';

export interface DenseCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseCityChip({ label = 'DenseCityChip', onDelete }: DenseCityChipProps) {
  return (
    <>
      <Heavy0947 />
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
