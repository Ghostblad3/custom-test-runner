import { Chip } from '@mui/material';

export interface DenseTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseTopicChip({ label = 'DenseTopicChip', onDelete }: DenseTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
