'use client';
import React, {useState} from "react";
import { Button, Typography, Card, CardMedia, CardContent, Container } from "@mui/material";
import Grid from '@mui/material/Grid2';
import arrow from "../../../public/Icons/HeaderIcons/podcast-arrow.svg";
import { useRouter } from "next/navigation";
import podcastVideo1Thumb from "../../../public/Icons/podcastCard1.png";
import { useAuth } from "../../AuthContext.js/AutoContext";


const categories = ["All", "Accessibility",];
const podcasts = [
    {
        title: "Why Web Accessibility Matters for K-12 & Higher Education",
        description: "Discover why web accessibility is essential for K-12 and higher education, the risks of non-compliance, and practical solutions for inclusive learning.",
        videoUrl: "sample-url",
        url: "/podcasts/Why-Web-Accessibility-Matters-for-K12-&-Higher-Education"
    },
];

const PodcastVideo = () => {
    const {readMode}= useAuth();
    const [selected, setSelected]= useState(1);
    const router = useRouter();
    const handleClick=(index)=>{
        setSelected(index)
    }

    return (
        <Container maxWidth={'xl'}>
            {!readMode && <Grid container spacing={{ xs: 2, sm: 4, md: 3, lg: 3, xl: 6 }}>
                <Grid
                    sx={{ px: { xs: 2, sm: 2, md: 2, lg: 2, xl: 2 } }}
                    size={{ xs: 12, sm: 12, md: 3, lg: 3, xl: 3 }} >
                    <Grid container flexDirection={{ xs: 'row', md: 'column' }} spacing={{ xs: 1, sm: 1, md: 1 }} >
                        {categories.map((category, index) => (
                            <Button className="auditSiteBtn" key={category} size='small' onClick={()=>handleClick(index)}
                                sx={{
                                    maxWidth: { xs: "40%", sm: "100%", md: "90%", lg: "80%", xl: "70%" },
                                    justifyContent: { xs: "center", md: "flex-start" }, fontWeight: 500,
                                    fontSize: { xs: '12px', sm:"14px", md: "16px", lg: "20px", xl:"24px" }, bgcolor: selected ===index ? "rgba(34, 34, 34, 1)" : "#fff",
                                    color: selected ===index ? "white" : "#212121",
                                    textTransform: "none",
                                    borderRadius: "10px",
                                    py: { xs: "12px", md: "14px" }, px: { xs: "10px", sm: "40px", md: "10px" },
                                    "&:hover": { bgcolor: "rgba(34, 34, 34, 1)", color: "#fff" },
                                }}
                                aria-label={`Filter by ${category}`} >
                                {category}
                            </Button>
                        ))}
                    </Grid>
                </Grid>

                <Grid sx={{ px: { xs: 2, sm: 2, md: 4, lg: 4, xl: 6 }, borderLeft: { md: "1px solid rgba(0, 0, 0, 0.1)" } }}
                    size={{ xs: 12, sm: 12, md: 9, lg: 9, xl: 9 }}>
                    <Grid container spacing={{xs:1, sm:3}}>
                        {podcasts.map((podcast, index) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={index}>
                                <Card sx={{ border: "none", boxShadow: "none", cursor:"pointer" }} onClick={()=> router.push(`${podcast?.url}`)}>
                                    <CardMedia >
                                        <img 
                                            src={podcastVideo1Thumb?.src}
                                            alt="video thumbnail"
                                            style={{ borderRadius: "20px", width: "100%" }}
                                        />
                                    </CardMedia>
                                    <CardContent sx={{padding:{xs:1, sm:1}}}>
                                        <Typography variant="h3" component={'p'} fontWeight={600}>
                                            {podcast.title}
                                        </Typography>
                                        <Typography variant="h6" component={'p'} fontWeight={400} sx={{ color: "rgba(0, 0, 0, 0.6)" }} py={{ xs: "8px", sm:1 }}>
                                            {podcast.description}
                                        </Typography>
                                        <a style={{ textDecoration: "none", }} href={podcast?.url}>
                                            <Typography sx={{ fontWeight: 500, color: "rgba(0, 0, 0, 1)", pt:{xs:1} }} variant="h6" component={'p'}>Learn more <img src={arrow.src} alt='link' /></Typography>
                                        </a>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>}
        </Container>
    );
};

export default PodcastVideo;
