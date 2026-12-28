import { Chip } from '@mui/material';
import { Heavy0822 } from '../barrel-components';

export interface PrimaryGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryGenreChip({ label = 'PrimaryGenreChip', onDelete }: PrimaryGenreChipProps) {
  return (
    <>
      <Heavy0822 />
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
