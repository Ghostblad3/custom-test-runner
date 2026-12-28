import { Chip } from '@mui/material';

export interface SoftTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftTagChip({ label = 'SoftTagChip', onDelete }: SoftTagChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
