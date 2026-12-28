import { Chip } from '@mui/material';
import { Heavy0547 } from '../barrel-components';

export interface StackedCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedCategoryChip({ label = 'StackedCategoryChip', onDelete }: StackedCategoryChipProps) {
  return (
    <>
      <Heavy0547 />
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
