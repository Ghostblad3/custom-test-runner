import { Chip } from '@mui/material';

export interface PrimaryEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryEmailChip({ label = 'PrimaryEmailChip', onDelete }: PrimaryEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
