import { Box, Center, Icon } from "@chakra-ui/react";
import React, { forwardRef, memo } from "react";
import { CiCalendar } from "react-icons/ci";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const DateCustomInput = forwardRef(({ value, onClick, clearData }, ref) => (
  <Center
    ref={ref}
    onClick={onClick}
    cursor="pointer"
    position="relative"
    w="100%"
    h="100%"
  >
    {value && (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        fontSize="2xl"
        color="red.300"
        cursor="pointer"
        position="absolute"
        left="20"
        top="50%"
        transform="translateY(-50%)"
        onClick={(e) => {
          e.stopPropagation();
          clearData();
        }}
      >
        &times;
      </Box>
    )}

    {/* النص أو الأيقونة في النص */}
    {value ? <span>{value}</span> : <Icon as={CiCalendar} fontSize="3xl" />}
  </Center>
));

const DateCell = memo(({ getValue, row, column, table }) => {
  const date = getValue();
  const { updateData } = column.columnDef.meta;
  return (
    <DatePicker
      wrapperClassName="data-wrapper"
      dateFormat="MMM d"
      selected={date}
      onChange={(date) => updateData(row.index, column.id, date)}
      customInput={
        <DateCustomInput
          clearData={() => updateData(row.index, column.id, null)}
        />
      }
    />
  );
});

DateCell.displayName = "DateCell";

export default DateCell;
