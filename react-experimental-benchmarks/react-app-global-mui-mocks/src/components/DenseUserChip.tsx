import { Chip } from '@mui/material';

export interface DenseUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseUserChip({ label = 'DenseUserChip', onDelete }: DenseUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
