import { Box, Divider, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';

import { Avatar,AvatarGroup} from '@mui/material'

import * as React from 'react';
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { ImagesGalary } from '../data/ImagesGalary';
import { Messages } from '../data/Messages';
import {AvatarData} from '../data/AvatarData';
export default function RightSide() {
  return (
    <Box sx={{display:{xs:"none",sm:"block"}}} flex={2} p={2}>  
    <Box sx={{position:'sticky',top:'0'}}>
      <Typography variant='h6' fontWeight={100}>Online Friends</Typography>
      <AvatarGroup max={7} mr={2}   sx={{
    justifyContent: 'flex-start', // يبدأ من أول المساحة
    marginRight: 2,               // أو احذفها إن لم تكن تريدها
  }}>
  {AvatarData.map((item)=>(
     <Avatar alt={item.name} src={item.image} />
  ))}

</AvatarGroup>
       <Typography variant='h6' fontWeight={100}>Latest Fotos</Typography>
        <ImageList sx={{ width: 300, height: 300 }}  cols={3} rowHeight={100}>
      {ImagesGalary.map((item) => (
        <ImageListItem key={item.img}>
          <img
            srcSet={`${item.img}?w=100&h=100&fit=crop&auto=format`}
            src={`${item.img}?w=100&h=100&fit=crop&auto=format`}
            alt={item.title}
            loading="lazy"
          />
        </ImageListItem>
      ))}
    </ImageList>
<Typography variant='h6' mt={2} fontWeight={100}>Latest Messages</Typography>
 <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>

{ Messages.map((item)=>(
  <ListItem alignItems="flex-start"> <ListItemAvatar>
          <Avatar alt="Remy Sharp" src={item.image}/>
        </ListItemAvatar>
         <ListItemText
          primary="Brunch this weekend?"
          secondary={
            <React.Fragment>
              <Typography
                component="span"
                variant="body2"
                sx={{ color: 'text.primary', display: 'inline' }}
              >
                {item.name}
              </Typography>
            {item.text}
            </React.Fragment>
          }
        />
      </ListItem>
)
  
 )}

       
       
      <Divider variant="inset" component="li" />
 </List>
      </Box></Box>
  )
}
