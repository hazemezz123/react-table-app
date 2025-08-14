import { Input, InputGroup } from "@chakra-ui/react";
import { LuSearch } from "react-icons/lu";
import { useCallback, useMemo, useState, useEffect, memo } from "react";
import FilterPopover from "./FilterPopover";

const InputWithKbd = memo(({ columnFilters, setColumnFilters }) => {
  const [searchValue, setSearchValue] = useState("");

  const taskName = useMemo(
    () => columnFilters.find((f) => f.id === "task")?.value || "",
    [columnFilters]
  );

  // Sync local state with filter state on mount
  useEffect(() => {
    setSearchValue(taskName);
  }, [taskName]);

  const onFilterChange = useCallback(
    (id, value) => {
      setColumnFilters((prev) => {
        const otherFilters = prev.filter((f) => f.id !== id);
        return value ? [...otherFilters, { id, value }] : otherFilters;
      });
    },
    [setColumnFilters]
  );

  // Debounced filter update
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onFilterChange("task", searchValue);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchValue, onFilterChange]);

  return (
    <InputGroup maxW={250} mb={7} startElement={<LuSearch />}>
      <Input
        placeholder="Search tasks"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
    </InputGroup>
  );
});
InputWithKbd.displayName = "InputWithKbd";

export default InputWithKbd;
