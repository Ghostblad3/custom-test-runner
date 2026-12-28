import { Chip } from '@mui/material';

export interface LargeEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeEmailChip({ label = 'LargeEmailChip', onDelete }: LargeEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
