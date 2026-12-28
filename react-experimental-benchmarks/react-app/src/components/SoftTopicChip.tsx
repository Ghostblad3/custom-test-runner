import { Chip } from '@mui/material';

export interface SoftTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftTopicChip({ label = 'SoftTopicChip', onDelete }: SoftTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
