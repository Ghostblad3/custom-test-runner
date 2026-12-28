import { Chip } from '@mui/material';

export interface GhostRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostRegionChip({ label = 'GhostRegionChip', onDelete }: GhostRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
