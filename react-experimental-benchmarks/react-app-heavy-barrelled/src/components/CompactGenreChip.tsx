import { Chip } from '@mui/material';
import { Heavy0333 } from '../barrel-components';

export interface CompactGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactGenreChip({ label = 'CompactGenreChip', onDelete }: CompactGenreChipProps) {
  return (
    <>
      <Heavy0333 />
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
