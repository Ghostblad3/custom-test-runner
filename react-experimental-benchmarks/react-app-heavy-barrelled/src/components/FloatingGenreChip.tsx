import { Chip } from '@mui/material';
import { Heavy0876 } from '../barrel-components';

export interface FloatingGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingGenreChip({ label = 'FloatingGenreChip', onDelete }: FloatingGenreChipProps) {
  return (
    <>
      <Heavy0876 />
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
