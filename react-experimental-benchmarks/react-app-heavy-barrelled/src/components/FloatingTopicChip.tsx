import { Chip } from '@mui/material';
import { Heavy0021 } from '../barrel-components';

export interface FloatingTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function FloatingTopicChip({ label = 'FloatingTopicChip', onDelete }: FloatingTopicChipProps) {
  return (
    <>
      <Heavy0021 />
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
