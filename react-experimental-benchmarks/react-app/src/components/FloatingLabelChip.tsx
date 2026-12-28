import { Chip } from '@mui/material';

export interface FloatingLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingLabelChip({ label = 'FloatingLabelChip', onDelete }: FloatingLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
