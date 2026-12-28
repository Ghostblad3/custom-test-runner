import { Chip } from '@mui/material';

export interface InlineEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineEmailChip({ label = 'InlineEmailChip', onDelete }: InlineEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
