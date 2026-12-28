import { Chip } from '@mui/material';
import { Heavy0611 } from '../barrel-components';

export interface GhostGenreChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostGenreChip({ label = 'GhostGenreChip', onDelete }: GhostGenreChipProps) {
  return (
    <>
      <Heavy0611 />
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
