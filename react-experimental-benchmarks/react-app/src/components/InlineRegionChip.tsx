import { Chip } from '@mui/material';

export interface InlineRegionChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineRegionChip({ label = 'InlineRegionChip', onDelete }: InlineRegionChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
