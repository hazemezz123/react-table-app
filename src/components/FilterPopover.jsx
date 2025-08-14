import {
  Button,
  Icon,
  Popover,
  Portal,
  Text,
  VStack,
  Checkbox,
  Flex,
} from "@chakra-ui/react";
import React, { useState } from "react";
import { CiFilter } from "react-icons/ci";
import { STATUSES } from "../data";
import { ColorIcon } from "./StatusCell";

const StatusItem = ({ status, setColumnFilters, isActive }) => (
  <Flex
    mt={3}
    align={"center"}
    cursor={"pointer"}
    borderRadius={5}
    fontWeight={"bold"}
    p={1.5}
    bg={isActive ? "gray.300" : "transparent"}
    _hover={{
      bg: "gray.200",
    }}
    onClick={() => {
      setColumnFilters((prev) => {
        const statusOfFilter = prev.find(
          (filter) => filter.id === "status"
        )?.value;
        if (!statusOfFilter) {
          return prev.concat({
            id: "status",
            value: [status.id],
          });
        }
        return prev.map((f) =>
          f.id === "status"
            ? {
                ...f,
                value: isActive
                  ? statusOfFilter.filter((s) => s != status.id)
                  : statusOfFilter.concat(status.id),
              }
            : f
        );
      });
    }}
  >
    <ColorIcon color={status.color} mr={3} />
    {status.name}
  </Flex>
);

const FilterPopover = ({ columnFilters, setColumnFilters }) => {
  const filterStatus =
    columnFilters.find((f) => f.id === "status")?.value || [];
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button size="sm" variant="outline">
          <Icon as={CiFilter} size={"xl"} />
          Filter
        </Button>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Body>
              <Text mb="4" fontWeight={"bold"} fontSize={"md"}>
                Filter By :
              </Text>
              <Text fontWeight={"bold"} color="gray.400" mb={1}>
                Status
              </Text>
              {STATUSES.map((state) => (
                <StatusItem
                  status={state}
                  key={state.id}
                  isActive={filterStatus.includes(state.id)}
                  setColumnFilters={setColumnFilters}
                />
              ))}
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

export default FilterPopover;
