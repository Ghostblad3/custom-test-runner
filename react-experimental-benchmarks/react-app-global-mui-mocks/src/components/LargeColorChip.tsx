import { Chip } from '@mui/material';

export interface LargeColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeColorChip({ label = 'LargeColorChip', onDelete }: LargeColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
