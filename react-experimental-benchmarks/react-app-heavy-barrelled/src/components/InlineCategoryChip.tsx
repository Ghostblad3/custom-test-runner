import { Chip } from '@mui/material';
import { Heavy0359 } from '../barrel-components';

export interface InlineCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineCategoryChip({ label = 'InlineCategoryChip', onDelete }: InlineCategoryChipProps) {
  return (
    <>
      <Heavy0359 />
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
