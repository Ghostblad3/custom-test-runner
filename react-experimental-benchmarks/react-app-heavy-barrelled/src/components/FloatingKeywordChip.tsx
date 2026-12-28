import { Chip } from '@mui/material';
import { Heavy0605 } from '../barrel-components';

export interface FloatingKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingKeywordChip({ label = 'FloatingKeywordChip', onDelete }: FloatingKeywordChipProps) {
  return (
    <>
      <Heavy0605 />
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
