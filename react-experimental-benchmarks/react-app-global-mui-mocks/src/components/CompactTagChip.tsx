import { Chip } from '@mui/material';

export interface CompactTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactTagChip({ label = 'CompactTagChip', onDelete }: CompactTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
