import { Chip } from '@mui/material';

export interface LargeStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeStatusChip({ label = 'LargeStatusChip', onDelete }: LargeStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
