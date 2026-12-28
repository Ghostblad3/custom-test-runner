import { Chip } from '@mui/material';

export interface SubtleRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleRegionChip({ label = 'SubtleRegionChip', onDelete }: SubtleRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
