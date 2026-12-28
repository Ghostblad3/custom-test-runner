import { Chip } from '@mui/material';
import { Heavy0644 } from '../barrel-components';

export interface DenseCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseCategoryChip({ label = 'DenseCategoryChip', onDelete }: DenseCategoryChipProps) {
  return (
    <>
      <Heavy0644 />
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
