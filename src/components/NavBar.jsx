import styled from "@emotion/styled";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  InputBase,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import SpaIcon from "@mui/icons-material/Spa";
import MailIcon from "@mui/icons-material/Mail";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { theme } from "../theme ";
const StyledToolBar = styled(Toolbar)({
  display: "flex",
  justifyContent: "space-between",
});
const Search = styled("div")(({ theme }) => ({
  backgroundColor: "white",
  borderRadius: theme.shape.borderRadius,
  padding: "0px 10px",
  width: "40%",
}));
const Icons = styled(Box)(() => ({
  display: "none",
  gap: "20px",
  alignItems: "center",
  [theme.breakpoints.up("sm")]: { display: "flex" },
}));
const UserBox = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
  alignItems: "center",
  [theme.breakpoints.up('sm')]:{display:'none'}
}));
export default function NavBar() {
  const[open,setOpen]=useState(false);
  return (
    <AppBar bgcolor={"pink"} position="sticky">
      <StyledToolBar>
        <Typography variant="h6" sx={{ display: { xs: "none", sm: "block" } }}>
          {" "}
          LAMMO
        </Typography>
        <SpaIcon sx={{ display: { xs: "block", sm: "none" } }} />
        <Search>
          {" "}
          <InputBase placeholder="Search..." />
        </Search>
        <Icons>
          <Badge badgeContent={4}>
            <MailIcon />
          </Badge>
          <Badge badgeContent={4}>
            <NotificationsNoneIcon />
          </Badge>
           <Avatar onClick={(e)=>setOpen(true)}  sx={{ width: 30, height: 30 }}>H</Avatar>
        </Icons>{" "}
        <UserBox onClick={(e)=>setOpen(true)}>
          <Avatar sx={{ width: 30, height: 30 }}>H</Avatar>
          <Typography variant="span">Rahaf</Typography>
        </UserBox>
          <Menu
        id="demo-positioned-menu"
        aria-labelledby="demo-positioned-button"
       
        open={open}
        onClose={(e)=>setOpen(false)}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'rifht',
        }}
      >
        <MenuItem onClick={(e)=>setOpen(false)}>Profile</MenuItem>
        <MenuItem onClick={(e)=>setOpen(false)}>My account</MenuItem>
        <MenuItem onClick={(e)=>setOpen(false)}>Logout</MenuItem>
      </Menu>
      </StyledToolBar>
    </AppBar>
  );
}
