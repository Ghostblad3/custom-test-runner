import { Chip } from '@mui/material';
import { Heavy0033 } from '../barrel-components';

export interface LargeKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeKeywordChip({ label = 'LargeKeywordChip', onDelete }: LargeKeywordChipProps) {
  return (
    <>
      <Heavy0033 />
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
