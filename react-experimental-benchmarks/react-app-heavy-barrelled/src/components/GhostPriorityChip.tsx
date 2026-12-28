import { Chip } from '@mui/material';
import { Heavy0597 } from '../barrel-components';

export interface GhostPriorityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostPriorityChip({ label = 'GhostPriorityChip', onDelete }: GhostPriorityChipProps) {
  return (
    <>
      <Heavy0597 />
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
