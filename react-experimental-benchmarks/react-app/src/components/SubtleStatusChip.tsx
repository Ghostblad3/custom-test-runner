import { Chip } from '@mui/material';

export interface SubtleStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleStatusChip({ label = 'SubtleStatusChip', onDelete }: SubtleStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
