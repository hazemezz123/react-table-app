import { Input } from "@chakra-ui/react";
import React, { useEffect, useState, memo } from "react";

const EditTableCell = memo(({ getValue, row, column, table }) => {
  const initialValue = getValue();
  const [value, setValue] = useState(initialValue);

  const onBlur = () => {
    table.options.meta?.updateData(row.index, column.id, value);
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);
  return (
    <Input
      onBlur={onBlur}
      onChange={(e) => setValue(e.target.value)}
      value={value}
      variant="filled"
      size="sm"
      w="fit-content"
      px={2}
      py={1}
      fontSize="sm"
      borderRadius="md"
      bg="gray.50"
      _hover={{ bg: "gray.100" }}
      _focus={{
        borderColor: "blue.400",
        boxShadow: "0 0 0 1px rgba(66, 153, 225, 0.6)",
        bg: "white",
      }}
      overflow="hidden"
      textOverflow="ellipsis"
      whiteSpace="nowrap"
    />
  );
});

EditTableCell.displayName = "EditTableCell";

export default EditTableCell;
