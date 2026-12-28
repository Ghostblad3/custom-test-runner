import { Chip } from '@mui/material';

export interface InlineLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineLabelChip({ label = 'InlineLabelChip', onDelete }: InlineLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
