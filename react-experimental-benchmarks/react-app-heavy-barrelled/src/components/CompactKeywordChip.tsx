import { Chip } from '@mui/material';
import { Heavy0390 } from '../barrel-components';

export interface CompactKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactKeywordChip({ label = 'CompactKeywordChip', onDelete }: CompactKeywordChipProps) {
  return (
    <>
      <Heavy0390 />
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
