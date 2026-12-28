import { Chip } from '@mui/material';

export interface InlineStatusChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineStatusChip({ label = 'InlineStatusChip', onDelete }: InlineStatusChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
