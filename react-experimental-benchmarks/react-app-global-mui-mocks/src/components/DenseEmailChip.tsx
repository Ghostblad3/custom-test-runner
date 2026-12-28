import { Chip } from '@mui/material';

export interface DenseEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseEmailChip({ label = 'DenseEmailChip', onDelete }: DenseEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
