import { Chip } from '@mui/material';

export interface FloatingTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingTopicChip({ label = 'FloatingTopicChip', onDelete }: FloatingTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
