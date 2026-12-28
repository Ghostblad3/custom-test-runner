import { Chip } from '@mui/material';

export interface StackedUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedUserChip({ label = 'StackedUserChip', onDelete }: StackedUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
