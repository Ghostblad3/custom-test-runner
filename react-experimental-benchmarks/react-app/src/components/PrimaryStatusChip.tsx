import { Chip } from '@mui/material';

export interface PrimaryStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryStatusChip({ label = 'PrimaryStatusChip', onDelete }: PrimaryStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
