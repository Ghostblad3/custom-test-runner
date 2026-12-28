import { Chip } from '@mui/material';
import { Heavy0224 } from '../barrel-components';

export interface FloatingCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingCategoryChip({ label = 'FloatingCategoryChip', onDelete }: FloatingCategoryChipProps) {
  return (
    <>
      <Heavy0224 />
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
