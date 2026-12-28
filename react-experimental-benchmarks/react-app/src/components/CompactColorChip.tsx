import { Chip } from '@mui/material';

export interface CompactColorChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactColorChip({ label = 'CompactColorChip', onDelete }: CompactColorChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
