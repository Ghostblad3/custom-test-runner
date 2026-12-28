import { Chip } from '@mui/material';
import { Heavy0774 } from '../barrel-components';

export interface GhostUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostUserChip({ label = 'GhostUserChip', onDelete }: GhostUserChipProps) {
  return (
    <>
      <Heavy0774 />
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
