import { Chip } from '@mui/material';
import { Heavy0818 } from '../barrel-components';

export interface LargeCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeCategoryChip({ label = 'LargeCategoryChip', onDelete }: LargeCategoryChipProps) {
  return (
    <>
      <Heavy0818 />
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
