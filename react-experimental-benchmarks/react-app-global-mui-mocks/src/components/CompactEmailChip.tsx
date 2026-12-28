import { Chip } from '@mui/material';

export interface CompactEmailChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactEmailChip({ label = 'CompactEmailChip', onDelete }: CompactEmailChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
