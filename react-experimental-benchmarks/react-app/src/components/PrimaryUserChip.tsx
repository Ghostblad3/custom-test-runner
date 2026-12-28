import { Chip } from '@mui/material';

export interface PrimaryUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryUserChip({ label = 'PrimaryUserChip', onDelete }: PrimaryUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
