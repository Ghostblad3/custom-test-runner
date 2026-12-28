import { Chip } from '@mui/material';

export interface InlineCategoryChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineCategoryChip({ label = 'InlineCategoryChip', onDelete }: InlineCategoryChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
