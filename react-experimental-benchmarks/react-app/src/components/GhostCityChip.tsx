import { Chip } from '@mui/material';

export interface GhostCityChipProps {
  label?: string;
  onDelete?: () => void;
}

export function GhostCityChip({ label = 'GhostCityChip', onDelete }: GhostCityChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
