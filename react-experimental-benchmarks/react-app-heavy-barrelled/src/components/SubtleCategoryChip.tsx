import { Chip } from '@mui/material';
import { Heavy0578 } from '../barrel-components';

export interface SubtleCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleCategoryChip({ label = 'SubtleCategoryChip', onDelete }: SubtleCategoryChipProps) {
  return (
    <>
      <Heavy0578 />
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
