'use client';
import React, { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";
import palette from "../../../Theme/palette";
import podcastVideo1Thumb from "../../../public/Icons/podcast1.png";
import { useAuth } from "../../AuthContext.js/AutoContext";
import FirstSectionWrapper from "../../components/FirstSectionWrapper";
import HomeImage from "../../../public/assets/simplify.svg";

const DigitalExperience = () => {
    const { readMode } = useAuth();
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    return (
        <FirstSectionWrapper
            paddingTop={{ xs: 5, sm: 5, md: 7, lg:readMode ? 0 : 9, xl:readMode ? 0 : 10, xxl:readMode ? 0 : 12 }}
            bgImage={HomeImage}>
            <Container maxWidth="lg" sx={{ pb: { xs: 2, sm: 4, md: 6, lg: readMode ? 0 : 8, xl: readMode ? 0 : 10 } }}>
                <Grid
                    container
                    spacing={{ xs: 1, md: 2 }}
                    justifyContent="center"
                    alignItems="center"
                    flexDirection="column"
                    textAlign="center"
                >
                    <Typography
                        variant="h1"
                        component="h1"
                        role="heading"
                        sx={{
                            color: palette.primary.black,
                            mb: { xs: 2, md: 3, xl: 4 },
                            outline: "none",
                        }}
                        aria-label="Sample Digital Experience Hub">
                        <div aria-hidden={true}>
                            Sample&nbsp;
                            <span style={{ color: palette.primary.main }}>
                                <span className="bottomStyledHeading">
                                    Digital Experience
                                    <span className="headingTopRightArrow vpat">&nbsp;Hub</span>
                                </span>
                            </span>
                        </div>
                    </Typography>
                    <Typography
                        variant="h4"
                        component="p"
                        fontWeight={400}
                        textAlign="center"
                        sx={{
                            color: palette.primary.black,
                            px: { xs: 2, sm: 6, md: 14, lg: 20, xl: 10 },
                        }}
                    >
                        Stay ahead in digital excellence! Explore expert insights, best practices, and the latest trends in accessibility, usability, and compliance to create a seamless online experience for all.
                    </Typography>
                    {readMode ? <Typography component={'p'} sx={{py:2}}>Featured Webinar of Why Web Accessibility Matters for K-12 & Higher Education</Typography> : <Box
                        sx={{
                            width: "100%",
                            maxWidth: { xs: "100%", sm: "90%", md: "80%", lg: "80%", xl: "1220px" },
                            display: "flex",
                            justifyContent: "center",
                            mt: { xs: 2, md: 3 },
                            cursor: isVideoPlaying ? "default" : "pointer",
                        }}
                        onClick={() => setIsVideoPlaying(true)}
                    >
                        {!isVideoPlaying ? (
                            <img className="podcastVideo"
                                src={podcastVideo1Thumb?.src}
                                alt="video thumbnail"
                                style={{ borderRadius: "20px", width: "100%" }}
                            />
                        ) : (
                            <video width="100%" controls autoPlay style={{ borderRadius: "20px" }}>
                                <source
                                    src="sample-url"
                                    type="video/mp4"
                                />
                                <track src="/path/to/captions.vtt" kind="subtitles" srcLang="en" label="English" />
                                Your browser does not support the video tag.
                            </video>
                        )}
                    </Box>}
                </Grid>
            </Container>
        </FirstSectionWrapper>
    );
};

export default DigitalExperience;
