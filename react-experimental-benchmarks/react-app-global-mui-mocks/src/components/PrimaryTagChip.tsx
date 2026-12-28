import { Chip } from '@mui/material';

export interface PrimaryTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryTagChip({ label = 'PrimaryTagChip', onDelete }: PrimaryTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
