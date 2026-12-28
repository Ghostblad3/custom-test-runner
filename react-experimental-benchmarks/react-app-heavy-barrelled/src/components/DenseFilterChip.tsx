import { Chip } from '@mui/material';
import { Heavy0527 } from '../barrel-components';

export interface DenseFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseFilterChip({ label = 'DenseFilterChip', onDelete }: DenseFilterChipProps) {
  return (
    <>
      <Heavy0527 />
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
