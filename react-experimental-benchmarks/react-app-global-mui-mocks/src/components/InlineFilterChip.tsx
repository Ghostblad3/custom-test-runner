import { Chip } from '@mui/material';

export interface InlineFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineFilterChip({ label = 'InlineFilterChip', onDelete }: InlineFilterChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
