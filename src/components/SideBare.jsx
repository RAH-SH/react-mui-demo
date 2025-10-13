 import { Box, Divider, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Switch } from '@mui/material';
import React from 'react';

import HomeIcon from '@mui/icons-material/Home';
import ArticleIcon from '@mui/icons-material/Article';
import GroupsIcon from '@mui/icons-material/Groups';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import ModeNightIcon from '@mui/icons-material/ModeNight';

export default function SideBare(props) {

  function handelTheme(){
     if(props.mode ==='light')
     props.setMode('dark');
    else props.setMode('light');
  }
  return (
    <Box bgcolor='primary' flex={1} p={1} sx={{display:{xs:"none",sm:"block"}}}>
      <Box position={'fixed'}>
    
        <List>
          <ListItem >
            <ListItemButton component='a' href='#home' className='active' >
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="HomePage"  sx={{display:{sm:"none",md:"block"}}} />
            </ListItemButton>
          </ListItem>
          <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <ArticleIcon />
              </ListItemIcon>
              <ListItemText primary="Pages"   sx={{display:{sm:"none",md:"block"}}} />
            </ListItemButton>
          </ListItem>
           <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <GroupsIcon />
              </ListItemIcon>
              <ListItemText primary="Groups"  sx={{display:{sm:"none",md:"block"}}}  />
            </ListItemButton>
          </ListItem>
            <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <StorefrontIcon />
              </ListItemIcon>
              <ListItemText primary="MarketPlace"  sx={{display:{sm:"none",md:"block"}}} />
            </ListItemButton>
          </ListItem>
            <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Freinds"  sx={{display:{sm:"none",md:"block"}}}  />
            </ListItemButton>
          </ListItem>
            <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Setting"  sx={{display:{sm:"none",md:"block"}}}  />
            </ListItemButton>
          </ListItem>
            <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <AccountBoxIcon />
              </ListItemIcon>
              <ListItemText primary="Profile"  sx={{display:{sm:"none",md:"block"}}}  />
            </ListItemButton>
          </ListItem>
           <ListItem >
            <ListItemButton>
              <ListItemIcon>
                <ModeNightIcon />
              </ListItemIcon>
             <Switch  onClick={handelTheme}/>
            </ListItemButton>
          </ListItem>
        </List>
 
      <Divider />
    </Box>
    </Box>
  )
}
