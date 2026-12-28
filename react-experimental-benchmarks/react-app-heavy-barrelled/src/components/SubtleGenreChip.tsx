import { Chip } from '@mui/material';
import { Heavy0048 } from '../barrel-components';

export interface SubtleGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleGenreChip({ label = 'SubtleGenreChip', onDelete }: SubtleGenreChipProps) {
  return (
    <>
      <Heavy0048 />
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
