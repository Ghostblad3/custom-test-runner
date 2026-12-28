import { Chip } from '@mui/material';

export interface SubtleTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleTopicChip({ label = 'SubtleTopicChip', onDelete }: SubtleTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
