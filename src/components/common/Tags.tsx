import { Box, Flex } from '@mantine/core';
import { getTagColor } from './colors';

export default function Tag(props: { type: string }) {
  const type = props.type;
  const color = getTagColor(type);
  return (
    <Flex bdrs={10} pr={5} bd={`2px solid ${color}`}>
      <Box h={15} w={15} bdrs="50%" m={5} bg={color} />
      {type}
    </Flex>
  );
}
