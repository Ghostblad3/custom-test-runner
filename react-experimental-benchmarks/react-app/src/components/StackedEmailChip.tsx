import { Chip } from '@mui/material';

export interface StackedEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedEmailChip({ label = 'StackedEmailChip', onDelete }: StackedEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
