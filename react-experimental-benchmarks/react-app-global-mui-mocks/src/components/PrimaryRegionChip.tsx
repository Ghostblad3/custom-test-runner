import { Chip } from '@mui/material';

export interface PrimaryRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryRegionChip({ label = 'PrimaryRegionChip', onDelete }: PrimaryRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
