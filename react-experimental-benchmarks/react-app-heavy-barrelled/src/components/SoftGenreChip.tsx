import { Chip } from '@mui/material';
import { Heavy0512 } from '../barrel-components';

export interface SoftGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftGenreChip({ label = 'SoftGenreChip', onDelete }: SoftGenreChipProps) {
  return (
    <>
      <Heavy0512 />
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
