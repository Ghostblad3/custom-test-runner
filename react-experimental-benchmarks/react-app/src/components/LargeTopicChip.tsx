import { Chip } from '@mui/material';

export interface LargeTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeTopicChip({ label = 'LargeTopicChip', onDelete }: LargeTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
