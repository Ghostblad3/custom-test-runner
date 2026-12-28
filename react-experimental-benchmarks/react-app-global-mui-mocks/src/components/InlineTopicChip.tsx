import { Chip } from '@mui/material';

export interface InlineTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineTopicChip({ label = 'InlineTopicChip', onDelete }: InlineTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
