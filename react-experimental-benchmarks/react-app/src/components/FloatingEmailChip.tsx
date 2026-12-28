import { Chip } from '@mui/material';

export interface FloatingEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingEmailChip({ label = 'FloatingEmailChip', onDelete }: FloatingEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
