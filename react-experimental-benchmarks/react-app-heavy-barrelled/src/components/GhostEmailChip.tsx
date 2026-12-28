import { Chip } from '@mui/material';
import { Heavy0225 } from '../barrel-components';

export interface GhostEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostEmailChip({ label = 'GhostEmailChip', onDelete }: GhostEmailChipProps) {
  return (
    <>
      <Heavy0225 />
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
