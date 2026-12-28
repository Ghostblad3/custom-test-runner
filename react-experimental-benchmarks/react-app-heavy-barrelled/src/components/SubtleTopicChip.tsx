import { Chip } from '@mui/material';
import { Heavy0081 } from '../barrel-components';

export interface SubtleTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleTopicChip({ label = 'SubtleTopicChip', onDelete }: SubtleTopicChipProps) {
  return (
    <>
      <Heavy0081 />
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
