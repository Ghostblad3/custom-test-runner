import { Chip } from '@mui/material';
import { Heavy0532 } from '../barrel-components';

export interface CompactCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactCategoryChip({ label = 'CompactCategoryChip', onDelete }: CompactCategoryChipProps) {
  return (
    <>
      <Heavy0532 />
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
