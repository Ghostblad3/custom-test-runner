import { Chip } from '@mui/material';

export interface InlineColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineColorChip({ label = 'InlineColorChip', onDelete }: InlineColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
