import { Chip } from '@mui/material';

export interface BorderedKeywordChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedKeywordChip({ label = 'BorderedKeywordChip', onDelete }: BorderedKeywordChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
