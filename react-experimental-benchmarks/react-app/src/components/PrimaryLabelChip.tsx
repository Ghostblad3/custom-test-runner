import { Chip } from '@mui/material';

export interface PrimaryLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryLabelChip({ label = 'PrimaryLabelChip', onDelete }: PrimaryLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
