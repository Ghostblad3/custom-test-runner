import { Chip } from '@mui/material';
import { Heavy0589 } from '../barrel-components';

export interface DenseKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseKeywordChip({ label = 'DenseKeywordChip', onDelete }: DenseKeywordChipProps) {
  return (
    <>
      <Heavy0589 />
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
