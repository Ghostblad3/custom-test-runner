import { Chip } from '@mui/material';

export interface CompactRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactRegionChip({ label = 'CompactRegionChip', onDelete }: CompactRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
