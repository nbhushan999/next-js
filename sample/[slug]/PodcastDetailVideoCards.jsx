import React from "react";
import { Button, Typography, Card, CardMedia, CardContent, Container } from "@mui/material";
import Grid from '@mui/material/Grid2';
import arrow from "../../../public/Icons/HeaderIcons/podcast-arrow.svg";

const podcasts = [
    {
        title: "Why Web Accessibility Matters for K-12 & Higher Education",
        description: "Discover why web accessibility is essential for K-12 and higher education, the risks of non-compliance, and practical solutions for inclusive learning.",
        videoUrl: "sample-url",
        url: "/podcasts/Why-Web-Accessibility-Matters-for-K12-&-Higher-Education"
    },
];

const PodcastVideoCards = () => {

    return (
        <Container maxWidth={'xl'}>
            <Grid container spacing={{ xs: 2, sm: 4, md: 3, lg: 3, xl: 0 }}>
                  <Grid sx={{ px: { xs: 2, sm: 2, md: 4, lg: 4, xl: 6 } }}
                    size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                    <Grid container spacing={3}>
                        {podcasts.map((podcast, index) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                <Card sx={{ border: "none", boxShadow: "none"}}>
                                    <CardMedia >
                                        <video
                                            width="100%"
                                            controls
                                            preload="none"
                                            style={{ borderRadius: "20px" }} >
                                            <source src={podcast?.videoUrl} type="video/mp4" />
                                            <track
                                                src="/path/to/captions.vtt"
                                                kind="subtitles"
                                                srcLang="en"
                                                label="English"
                                            />
                                            Your browser does not support the video tag.
                                        </video>
                                    </CardMedia>
                                    <CardContent>
                                        <Typography variant="h3" component={'p'} fontWeight={600}>
                                            {podcast.title}
                                        </Typography>
                                        <Typography variant="h6" component={'p'} fontWeight={400} sx={{ color: "rgba(0, 0, 0, 0.6)" }} py={{ xs: 2 }}>
                                            {podcast.description}
                                        </Typography>
                                        <a style={{ textDecoration: "none", }} href={podcast?.url}>
                                            <Typography sx={{ fontWeight: 500, color: "rgba(0, 0, 0, 1)" }} variant="h6" component={'p'}>Learn more <img src={arrow.src} alt='link' /></Typography>
                                        </a>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Container>
    );
};

export default PodcastVideoCards;
