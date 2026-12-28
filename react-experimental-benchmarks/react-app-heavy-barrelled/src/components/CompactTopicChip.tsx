import { Chip } from '@mui/material';
import { Heavy0028 } from '../barrel-components';

export interface CompactTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function CompactTopicChip({ label = 'CompactTopicChip', onDelete }: CompactTopicChipProps) {
  return (
    <>
      <Heavy0028 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
