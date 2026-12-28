import { Chip } from '@mui/material';

export interface FloatingRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingRegionChip({ label = 'FloatingRegionChip', onDelete }: FloatingRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
