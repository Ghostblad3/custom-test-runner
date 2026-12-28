import { Chip } from '@mui/material';

export interface SubtleTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleTagChip({ label = 'SubtleTagChip', onDelete }: SubtleTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
