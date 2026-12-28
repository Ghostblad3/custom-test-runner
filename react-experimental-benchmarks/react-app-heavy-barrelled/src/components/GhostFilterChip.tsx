import { Chip } from '@mui/material';
import { Heavy0974 } from '../barrel-components';

export interface GhostFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostFilterChip({ label = 'GhostFilterChip', onDelete }: GhostFilterChipProps) {
  return (
    <>
      <Heavy0974 />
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
