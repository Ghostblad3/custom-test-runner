import { Chip } from '@mui/material';

export interface InlineUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineUserChip({ label = 'InlineUserChip', onDelete }: InlineUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
