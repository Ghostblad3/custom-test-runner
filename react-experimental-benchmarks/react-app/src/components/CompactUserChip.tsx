import { Chip } from '@mui/material';

export interface CompactUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactUserChip({ label = 'CompactUserChip', onDelete }: CompactUserChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
