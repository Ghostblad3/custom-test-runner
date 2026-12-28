import { Chip } from '@mui/material';
import { Heavy0724 } from '../barrel-components';

export interface BorderedTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function BorderedTopicChip({ label = 'BorderedTopicChip', onDelete }: BorderedTopicChipProps) {
  return (
    <>
      <Heavy0724 />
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
