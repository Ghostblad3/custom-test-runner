import { Chip } from '@mui/material';
import { Heavy0430 } from '../barrel-components';

export interface StackedKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedKeywordChip({ label = 'StackedKeywordChip', onDelete }: StackedKeywordChipProps) {
  return (
    <>
      <Heavy0430 />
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
