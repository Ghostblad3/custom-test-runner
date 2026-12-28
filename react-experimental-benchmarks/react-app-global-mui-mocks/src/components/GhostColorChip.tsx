import { Chip } from '@mui/material';

export interface GhostColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostColorChip({ label = 'GhostColorChip', onDelete }: GhostColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
