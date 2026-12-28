import { Chip } from '@mui/material';

export interface CompactLabelChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactLabelChip({ label = 'CompactLabelChip', onDelete }: CompactLabelChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
