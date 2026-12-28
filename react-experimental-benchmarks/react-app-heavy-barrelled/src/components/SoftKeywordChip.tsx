import { Chip } from '@mui/material';
import { Heavy0902 } from '../barrel-components';

export interface SoftKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftKeywordChip({ label = 'SoftKeywordChip', onDelete }: SoftKeywordChipProps) {
  return (
    <>
      <Heavy0902 />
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
