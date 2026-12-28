import { Chip } from '@mui/material';
import { Heavy0835 } from '../barrel-components';

export interface PrimaryTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function PrimaryTopicChip({ label = 'PrimaryTopicChip', onDelete }: PrimaryTopicChipProps) {
  return (
    <>
      <Heavy0835 />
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
