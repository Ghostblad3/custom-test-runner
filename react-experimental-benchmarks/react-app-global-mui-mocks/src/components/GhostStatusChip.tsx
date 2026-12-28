import { Chip } from '@mui/material';

export interface GhostStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostStatusChip({ label = 'GhostStatusChip', onDelete }: GhostStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
