import { Chip } from '@mui/material';
import { Heavy0857 } from '../barrel-components';

export interface GhostStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostStatusChip({ label = 'GhostStatusChip', onDelete }: GhostStatusChipProps) {
  return (
    <>
      <Heavy0857 />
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
