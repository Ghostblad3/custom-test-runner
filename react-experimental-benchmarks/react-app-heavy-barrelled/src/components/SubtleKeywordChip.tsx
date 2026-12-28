import { Chip } from '@mui/material';
import { Heavy0813 } from '../barrel-components';

export interface SubtleKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleKeywordChip({ label = 'SubtleKeywordChip', onDelete }: SubtleKeywordChipProps) {
  return (
    <>
      <Heavy0813 />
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
