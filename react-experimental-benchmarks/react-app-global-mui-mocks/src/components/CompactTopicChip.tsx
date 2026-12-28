import { Chip } from '@mui/material';

export interface CompactTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactTopicChip({ label = 'CompactTopicChip', onDelete }: CompactTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
