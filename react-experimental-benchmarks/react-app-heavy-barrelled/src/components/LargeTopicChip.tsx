import { Chip } from '@mui/material';
import { Heavy0700 } from '../barrel-components';

export interface LargeTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeTopicChip({ label = 'LargeTopicChip', onDelete }: LargeTopicChipProps) {
  return (
    <>
      <Heavy0700 />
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
