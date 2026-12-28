import { Chip } from '@mui/material';
import { Heavy0947 } from '../barrel-components';

export interface SoftCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftCategoryChip({ label = 'SoftCategoryChip', onDelete }: SoftCategoryChipProps) {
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
