import { Chip } from '@mui/material';
import { Heavy0283 } from '../barrel-components';

export interface StackedGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedGenreChip({ label = 'StackedGenreChip', onDelete }: StackedGenreChipProps) {
  return (
    <>
      <Heavy0283 />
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
