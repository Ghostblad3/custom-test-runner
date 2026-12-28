import { Chip } from '@mui/material';

export interface GhostTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostTopicChip({ label = 'GhostTopicChip', onDelete }: GhostTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
