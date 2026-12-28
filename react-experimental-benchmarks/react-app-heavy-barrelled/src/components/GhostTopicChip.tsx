import { Chip } from '@mui/material';
import { Heavy0104 } from '../barrel-components';

export interface GhostTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostTopicChip({ label = 'GhostTopicChip', onDelete }: GhostTopicChipProps) {
  return (
    <>
      <Heavy0104 />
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
