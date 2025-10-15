import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2";
import DigitalExperience from "./components/DigitalExperience";
import PodcastVideo from "./components/PodcastVideo";
import WebsiteAccessible from './components/WebsiteAccessible';

export const metadata = {
    title: "Sample ",
    description: "Explore and listen to all episodes of NavEase AI's podcast. Stay updated with insightful discussions on Accessibility, AI, technology, and innovation. ",
    openGraph: {
        locale: "en_US",
        type: "website",
        title: "Sample ",
        description: "Explore and listen to all episodes of NavEase AI's podcast. Stay updated with insightful discussions on Accessibility, AI, technology, and innovation. ",
        url: "Sample url",
    },
    alternates: {
        canonical: "Sample url",
    },
};

const Podcast = () => {
    return (
        <Box>
            <Grid container spacing={{ xs: 4, md: 4, lg: 6 }}>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                        <DigitalExperience />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }} sx={{ px: { xs: 1, sm: 1, md: 0 } }}>
                    <PodcastVideo />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }} sx={{ px: { xs: 1, sm: 1, md: 4 } }} >
                    <WebsiteAccessible mainTitle={'Is Your Website Truly Accessible?'} subTitle={'Discover and fix accessibility gaps on your site.'} btnText={'Audit Your Site'} />
                </Grid>
            </Grid>
        </Box>
    );
};

export default Podcast;
