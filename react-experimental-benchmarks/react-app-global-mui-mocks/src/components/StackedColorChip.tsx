import { Chip } from '@mui/material';

export interface StackedColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedColorChip({ label = 'StackedColorChip', onDelete }: StackedColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
