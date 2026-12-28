import { Chip } from '@mui/material';
import { Heavy0459 } from '../barrel-components';

export interface InlineTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineTopicChip({ label = 'InlineTopicChip', onDelete }: InlineTopicChipProps) {
  return (
    <>
      <Heavy0459 />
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
