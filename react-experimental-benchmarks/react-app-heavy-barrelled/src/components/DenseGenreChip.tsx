import { Chip } from '@mui/material';
import { Heavy0042 } from '../barrel-components';

export interface DenseGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseGenreChip({ label = 'DenseGenreChip', onDelete }: DenseGenreChipProps) {
  return (
    <>
      <Heavy0042 />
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
