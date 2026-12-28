import { Chip } from '@mui/material';
import { Heavy0863 } from '../barrel-components';

export interface LargeSkillChipProps {
  label?: string;
  onDelete?: () => void;
}

export function LargeSkillChip({ label = 'LargeSkillChip', onDelete }: LargeSkillChipProps) {
  return (
    <>
      <Heavy0863 />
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
