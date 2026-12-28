import { Chip } from '@mui/material';

export interface LargeTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeTagChip({ label = 'LargeTagChip', onDelete }: LargeTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
