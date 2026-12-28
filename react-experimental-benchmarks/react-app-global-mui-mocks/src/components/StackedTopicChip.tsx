import { Chip } from '@mui/material';

export interface StackedTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedTopicChip({ label = 'StackedTopicChip', onDelete }: StackedTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
