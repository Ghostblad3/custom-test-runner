import { Chip } from '@mui/material';

export interface FloatingUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingUserChip({ label = 'FloatingUserChip', onDelete }: FloatingUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
