import { Chip } from '@mui/material';

export interface GhostUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostUserChip({ label = 'GhostUserChip', onDelete }: GhostUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
