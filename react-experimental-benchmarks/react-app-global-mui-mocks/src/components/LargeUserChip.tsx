import { Chip } from '@mui/material';

export interface LargeUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeUserChip({ label = 'LargeUserChip', onDelete }: LargeUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
