import { Chip } from '@mui/material';
import { Heavy0935 } from '../barrel-components';

export interface GhostRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostRegionChip({ label = 'GhostRegionChip', onDelete }: GhostRegionChipProps) {
  return (
    <>
      <Heavy0935 />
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
