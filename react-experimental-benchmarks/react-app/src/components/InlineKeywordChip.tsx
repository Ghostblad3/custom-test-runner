import { Chip } from '@mui/material';

export interface InlineKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineKeywordChip({ label = 'InlineKeywordChip', onDelete }: InlineKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
