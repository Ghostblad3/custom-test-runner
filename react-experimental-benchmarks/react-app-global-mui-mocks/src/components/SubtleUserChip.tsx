import { Chip } from '@mui/material';

export interface SubtleUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleUserChip({ label = 'SubtleUserChip', onDelete }: SubtleUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
