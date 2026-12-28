import { Chip } from '@mui/material';
import { Heavy0505 } from '../barrel-components';

export interface SoftTopicChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SoftTopicChip({ label = 'SoftTopicChip', onDelete }: SoftTopicChipProps) {
  return (
    <>
      <Heavy0505 />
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
