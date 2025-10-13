import { Box, createTheme, Stack, ThemeProvider } from "@mui/material";
import "./App.css";
import Feed from "./components/Feed";
import NavBar from "./components/NavBar";
import RightSide from "./components/RightSide";
import SideBare from "./components/SideBare";
import Add from "./components/Add";
import { useState } from "react";

function App() {
  const [mode,setMode]=useState('light');
const theme = createTheme({

palette:{
   mode:mode,
        background:{
            leight:{
                primary:'#1976d2',
                secondary:'#ff4081'
            },
            dark:{
                primary:'#ff4081',
                secondary:'#1976d2'
            }
        },
        
    },
     shape: {
    borderRadius: 8,
  },
  spacing: 8,
})

 
 
  return (
       <ThemeProvider theme={theme}>
    <Box bgcolor={'background.default'} color={'text.primary'}>
      <NavBar />
      <Stack direction="row" spacing={2} justifyContent={"space-between"}>
        <SideBare  setMode={setMode} mode={mode}/>
        <Feed />
        <RightSide />
      </Stack>
      <Add />
    </Box>
    </ThemeProvider>
  );
}

export default App;
