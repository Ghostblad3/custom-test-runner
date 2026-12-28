import { Chip } from '@mui/material';

export interface SubtleColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleColorChip({ label = 'SubtleColorChip', onDelete }: SubtleColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
