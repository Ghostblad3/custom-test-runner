import { Chip } from '@mui/material';
import { Heavy0859 } from '../barrel-components';

export interface LargeGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeGenreChip({ label = 'LargeGenreChip', onDelete }: LargeGenreChipProps) {
  return (
    <>
      <Heavy0859 />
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
