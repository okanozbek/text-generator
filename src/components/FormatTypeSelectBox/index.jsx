import { createListCollection, Portal, Select } from '@chakra-ui/react';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { setType, useFormatType } from '../../redux/textGeneratorSlices';

const FormatTypeSelectBox = () => {
  const dispatch = useDispatch();
  const selectedType = useFormatType();

  const formatType = createListCollection({
    items: [
      { label: 'Text', value: 'text' },
      { label: 'HTML', value: 'html' },
    ],
  });

  const handleTypeChange = useCallback(
    (e) => {
      dispatch(setType(e.target.value));
    },
    [dispatch]
  );

  return (
    <div>
      <Select.Root
        collection={formatType}
        size="sm"
        width="200px"
        onChange={handleTypeChange}
        variant={'subtle'}
        defaultValue={[selectedType]}
      >
        <Select.HiddenSelect />
        <Select.Label textAlign="left" htmlFor='format-type'>
          Format Type:
        </Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Select Type" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Portal>
          <Select.Positioner>
            <Select.Content>
              {formatType.items.map((format) => (
                <Select.Item item={format} key={format.value}>
                  {format.label}
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Positioner>
        </Portal>
      </Select.Root>
    </div>
  );
};

export default FormatTypeSelectBox;
