import { Chip } from '@mui/material';
import { Heavy0721 } from '../barrel-components';

export interface PrimaryKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryKeywordChip({ label = 'PrimaryKeywordChip', onDelete }: PrimaryKeywordChipProps) {
  return (
    <>
      <Heavy0721 />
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
