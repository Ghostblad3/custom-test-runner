import { Chip } from '@mui/material';
import { Heavy0483 } from '../barrel-components';

export interface LargeUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeUserChip({ label = 'LargeUserChip', onDelete }: LargeUserChipProps) {
  return (
    <>
      <Heavy0483 />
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
