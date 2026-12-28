import { Chip } from '@mui/material';
import { Heavy0098 } from '../barrel-components';

export interface GhostColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostColorChip({ label = 'GhostColorChip', onDelete }: GhostColorChipProps) {
  return (
    <>
      <Heavy0098 />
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
