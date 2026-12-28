import { Chip } from '@mui/material';
import { Heavy0379 } from '../barrel-components';

export interface DenseTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function DenseTopicChip({ label = 'DenseTopicChip', onDelete }: DenseTopicChipProps) {
  return (
    <>
      <Heavy0379 />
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
