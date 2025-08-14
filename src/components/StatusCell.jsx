import { Box, Button, Menu, Portal } from "@chakra-ui/react";
import React, { memo } from "react";
import { STATUSES } from "../data";
export const ColorIcon = ({ color, ...props }) => {
  return <Box w="12px" h="12px" bg={color} borderRadius={"3px"} {...props} />;
};
const StatusCell = memo(({ getValue, row, column, table }) => {
  const { name, color } = getValue() || {};
  const { updateData } = column.columnDef.meta;
  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="outline" size="sm" bg={color || "transparent"}>
          {name}
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item
              cursor={"pointer"}
              onClick={() => updateData(row.index, column.id, null)}
            >
              <ColorIcon color={"red.400"} />
              None
            </Menu.Item>
            {STATUSES.map((status) => (
              <Menu.Item
                _hover={{ bg: "gray.200" }}
                cursor={"pointer"}
                onClick={() => updateData(row.index, column.id, status)}
                key={status.id}
              >
                <ColorIcon color={status.color} />
                {status.name}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
});

StatusCell.displayName = "StatusCell";

export default StatusCell;
