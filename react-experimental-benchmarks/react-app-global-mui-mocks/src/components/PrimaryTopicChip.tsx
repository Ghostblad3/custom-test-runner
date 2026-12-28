import { Chip } from '@mui/material';

export interface PrimaryTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryTopicChip({ label = 'PrimaryTopicChip', onDelete }: PrimaryTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
