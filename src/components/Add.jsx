import styled from "@emotion/styled";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import {
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Fab,
  IconButton,
  Modal,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useRef, useState } from "react";
import TagFacesIcon from "@mui/icons-material/TagFaces";
import InsertPhotoIcon from "@mui/icons-material/InsertPhoto";
import MissedVideoCallIcon from "@mui/icons-material/MissedVideoCall";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { Essen } from "../data/Essen";
import Picker from "emoji-picker-react";

export default function Add() {
  const [food, setFood] = useState(Essen);
  const [open, setOpen] = useState(false);
  const [imageurl, setImageUrl] = useState("");
  const [videourl, setVideos] = useState("");
  const [description, setDescription] = useState("");
  function handleClose() {
    setOpen(false);
    setImageUrl("");
    setDescription("");
  }
  function handleOpen() {
    setOpen(true);
  }
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,

    p: 4,
  };
  const UserBox = styled(Box)(() => ({
    display: "flex",
    gap: "12px",
    alignItems: "center",
  }));
  const fileInputRef = useRef(null);

  // عند الضغط على أيقونة الصورة
  const handlePhotoClick = () => {
    fileInputRef.current.click(); // فتح نافذة اختيار الملف
  };
  const filevideoInputRef = useRef(null);
  // عند اختيار صورة
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // eslint-disable-next-line no-lone-blocks
      {
        const imageUrl = URL.createObjectURL(file);
        setImageUrl(imageUrl);
        const newFood = {
          name: imageUrl,
          description: description,
        };
        console.log("choose photo..", file, file.name);
        setFood((prev) => [...prev, newFood]);
      }
      // هنا يمكنك رفع الصورة للسيرفر أو عرضها مباشرة
    }
  };
  const handleVideoClick = () => {
    filevideoInputRef.current.click(); // فتح نافذة اختيار الفيديو
  };

  const handlevideoFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const videoUrl = URL.createObjectURL(file);

      const newVideo = {
        name: file.name,
        url: videoUrl,
      };

      setVideos((prev) => [...prev, newVideo]);
    }
  };

  function handleSubmit() {}
  const [text, setText] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const onEmojiClick = (emojiData, event) => {
    setText((prev) => prev + emojiData.emoji);
    setShowPicker(false);
    setDescription((prev) => prev + emojiData.emoji);
  };
  return (
    <>
      <Tooltip title="Add" onClick={handleOpen}>
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            position: "fixed",
            bottom: 10,
            left: { xs: "50%", sm: "50%", md: 16 },
            transform: {
              xs: "translateX(-50%)",
              sm: "translateX(-50%)",
              md: "none",
            },
            opacity: { xs: 0.7, sm: 0.7, md: 1 },
            width: { xs: 40, sm: 48, md: 56 }, // التحكم بالحجم حسب الشاشة
            height: { xs: 40, sm: 48, md: 56 },
          }}
        >
          <AddIcon sx={{ width: 24, height: 24 }} />
        </Fab>
      </Tooltip>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} color={"text.primary"}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Create Your Post ...
          </Typography>
          <UserBox>
            <Avatar
              alt="Remy Sharp"
              src="https://www.material-ui.com/static/images/avatar/4.jpg"
            />
            <Typography>R.H</Typography>
          </UserBox>
          <TextField
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            id="standard-multiline-static"
            label="What's in Your mind?"
            multiline
            rows={4}
            sx={{ width: "100%" }}
            variant="standard"
          />
          <Stack direction="row" gap={2} m={2}>
            <TagFacesIcon
              color="primary"
              onClick={() => setShowPicker((prev) => !prev)}
            />
            {showPicker && (
              <Box>
                <Picker onEmojiClick={onEmojiClick} />
              </Box>
            )}
            <InsertPhotoIcon
              color="secondary"
              onClick={handlePhotoClick}
              sx={{ cursor: "pointer" }}
            />{" "}
            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            <MissedVideoCallIcon color="success" onClick={handleVideoClick} />
            <input
              type="file"
              accept="video/*"
              style={{ display: "none" }}
              ref={filevideoInputRef}
              onChange={handlevideoFileChange}
            />
            <PersonAddAlt1Icon color="error" />
          </Stack>
          <ButtonGroup
            fullWidth
            variant="contained"
            aria-label="Basic button group"
          >
            <Button variant="contained" onClick={handleSubmit}>
              Add Post
            </Button>
            <Button sx={{ width: "80px", pb: "3px" }}>
              <CalendarMonthIcon />
            </Button>
          </ButtonGroup>
          <Stack direction="column" mt={2} spacing={2}>
            {imageurl && (
              <Stack direction="row" spacing={1} alignItems="center">
                <img
                  m={5}
                  src={imageurl} // فقط الرابط المؤقت
                  alt={description}
                  loading="lazy"
                  style={{
                    width: "250px",
                    height: "150px",
                    objectFit: "cover",
                    marginTop: "5px",
                  }}
                />
                <IconButton aria-label="delete">
                  <DeleteIcon onClick={() => setImageUrl("")} />
                </IconButton>
              </Stack>
            )}
            {videourl && (
              <Stack direction="row" spacing={1} alignItems="center">
                {" "}
                <video
                  src={videourl}
                  width="250px"
                  height="150px"
                  controls
                  autoPlay
                />
                <IconButton aria-label="delete">
                  <DeleteIcon onClick={() => setVideos("")} />
                </IconButton>
              </Stack>
            )}
          </Stack>
          {/*  */}
        </Box>
      </Modal>
    </>
  );
}
