import { Chip } from '@mui/material';

export interface DenseTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseTagChip({ label = 'DenseTagChip', onDelete }: DenseTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
