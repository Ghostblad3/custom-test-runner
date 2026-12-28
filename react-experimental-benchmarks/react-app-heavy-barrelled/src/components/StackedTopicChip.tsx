import { Chip } from '@mui/material';
import { Heavy0083 } from '../barrel-components';

export interface StackedTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function StackedTopicChip({ label = 'StackedTopicChip', onDelete }: StackedTopicChipProps) {
  return (
    <>
      <Heavy0083 />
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
