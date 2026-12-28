import { Chip } from '@mui/material';

export interface InlineTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineTagChip({ label = 'InlineTagChip', onDelete }: InlineTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
