import { Chip } from '@mui/material';

export interface SubtleEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleEmailChip({ label = 'SubtleEmailChip', onDelete }: SubtleEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
