import { Chip } from '@mui/material';

export interface DenseStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseStatusChip({ label = 'DenseStatusChip', onDelete }: DenseStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
