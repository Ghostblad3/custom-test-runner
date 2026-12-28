import { Chip } from '@mui/material';

export interface LargeLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeLabelChip({ label = 'LargeLabelChip', onDelete }: LargeLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
