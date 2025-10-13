import { createTheme } from "@mui/material";

export const theme = createTheme({
    palette:{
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