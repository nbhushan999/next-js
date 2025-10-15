'use client';
import { Box, Button, Container, Divider, Typography } from '@mui/material'
import React, { useState } from 'react'
import backArrow from "../../../public/Icons/backCircleArrow.svg";
import Grid from '@mui/material/Grid2';
import { useRouter } from 'next/navigation';
import podcastVideo1Thumb from "../../../public/Icons/podcast1.png";
import FirstSectionWrapper from '../../components/FirstSectionWrapper';
import { useAuth } from '../../AuthContext.js/AutoContext';
import HomeImage from "../../../public/assets/simplify.svg";

const PodcastDetail = () => {
    const { readMode } = useAuth();
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    const router = useRouter();
    return (
        <FirstSectionWrapper paddingTop={{ xs: 1, sm: 2, md: 3, lg:readMode ? '0 !important' : 4, xl:readMode ? '0 !important' : 6, xxl:readMode ? '0 !important' : 8 }} bgImage={HomeImage}>
            <Box sx={{ pb: { xs: 2, sm: 4, md: 6, lg:readMode ? "0 !important" : 8, xl:readMode ? "0 !important" : 10 } }}>
                <Box sx={{ px: { xs: 2, sm: 6, md: 10, lg: readMode ? "40px" : 16, xl:readMode ? "40px" : 20 }, pb: { xs: 1, sm: 1, md: 2, lg:readMode ? "0 !important" :  3, xl:readMode ? "0 !important" :  4 } }}>
                   {readMode ? <a href='/podcasts'>Back</a> : <Button className='podcastBack' onClick={() => router.push('/podcasts')} variant='text' sx={{ fontSize: { xs: "15px", md: "16px", lg: "18px", xl: "20px" }, fontWeight: 500, color: "#222222", textTransform: "none" }}>
                        <img src={backArrow?.src} alt='back vector' />
                        Back
                    </Button>}
                </Box>
              {!readMode &&  <Divider />}
                <Container maxWidth={'xl'} sx={{ pt: { xs: 2, md: 4, lg:readMode ? "0 !important" : 6, xl:readMode ? "0 !important" : 8 } }}>
                    <Grid container spacing={{ xs: 2, md: 4, lg: 3, xl: 6 }} justifyContent='center' alignItems='center' >
                        <Typography component={'h1'} sx={{ color: "#00000", fontSize: { xs: "22px", sm: "24px", md: "26px", lg: "28px", xl: "32px" }, fontWeight: 600 }}>{readMode  ? 'Podcast:Why Web Accessibility Matters for K-12 & Higher Education' :  'Why Web Accessibility Matters for K-12 & Higher Education'}</Typography>
                        <Box
                            sx={{
                                width: '100%',
                                maxWidth: { xs: '100%', sm: '90%', md: '80%', lg: '80%', xl: "1220px" },
                                display: 'flex',
                                justifyContent: 'center',
                                cursor: isVideoPlaying ? "default" : "pointer",
                                mt: { xs: 2, md: 3 }
                            }} onClick={() => setIsVideoPlaying(true)}>
                            {!isVideoPlaying ? (
                                <img className="podcastVideo"
                                    src={podcastVideo1Thumb?.src}
                                    alt="video thumbnail"
                                    style={{ borderRadius: "20px", width: "100%" }}
                                />
                            ) : (
                                <video width="100%" controls autoPlay style={{ borderRadius: "20px" }}>
                                    <source
                                        src="sample-app"
                                        type="video/mp4"
                                    />
                                    <track src="/path/to/captions.vtt" kind="subtitles" srcLang="en" label="English" />
                                    Your browser does not support the video tag.
                                </video>
                            )}
                        </Box>
                    </Grid>
                </Container>
            </Box>
        </FirstSectionWrapper>
    )
}

export default PodcastDetail
