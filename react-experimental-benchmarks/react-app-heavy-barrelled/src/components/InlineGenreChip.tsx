import { Chip } from '@mui/material';
import { Heavy0339 } from '../barrel-components';

export interface InlineGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineGenreChip({ label = 'InlineGenreChip', onDelete }: InlineGenreChipProps) {
  return (
    <>
      <Heavy0339 />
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
