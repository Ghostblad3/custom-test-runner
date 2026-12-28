import { Chip } from '@mui/material';

export interface BorderedTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedTopicChip({ label = 'BorderedTopicChip', onDelete }: BorderedTopicChipProps) {
  return (
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  );
}
