import React from "react";
import { Box, Container, Heading, Text, VStack } from "@chakra-ui/react";
import TaskTable from "./components/TaskTable";
import "./App.css";
function App() {
  return (
    <Container maxW="6xl" py={8}>
      <Box textAlign="center">
        <Heading size="xl" mb={2}>
          Task Management Dashboard
        </Heading>
      </Box>
      <Box
        bg="white"
        shadow="md"
        rounded="lg"
        p={6}
        border="1px"
        borderColor="gray.200"
      >
        <TaskTable />
      </Box>
    </Container>
  );
}

export default App;
