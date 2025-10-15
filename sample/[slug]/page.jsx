import { Box } from "@mui/material";
import Grid from "@mui/material/Grid2";
import PodcastDetail from "./PodcastDetail";
import PodcastVideoCards from "./PodcastDetailVideoCards";
import WebsiteAccessible from "../components/WebsiteAccessible";

export const metadata = {
    title: "Why Web Accessibility Matters for K-12 & Higher Education",
    description: "Discover why web accessibility is essential for K-12 and higher education, the risks of non-compliance, and practical solutions for inclusive learning.",
    openGraph: {
        locale: "en_US",
        type: "website",
        title: "Why Web Accessibility Matters for K-12 & Higher Education",
        description: "Discover why web accessibility is essential for K-12 and higher education, the risks of non-compliance, and practical solutions for inclusive learning.",
        url: "sample url",
    },
    alternates: {
        canonical: "sample url",
    },
};

const page = () => {
    return (
        <Box>
            <Grid container spacing={{ xs: 4, md: 4, lg: 6 }}>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                            <PodcastDetail />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }} sx={{ px: { xs: 1, sm: 1, md: 0 } }}>
                    {/* <PodcastVideoCards/> */}
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }} sx={{ px: { xs: 1, sm: 1, md: 4 } }} >
                    <WebsiteAccessible mainTitle={'Is Your Website Truly Accessible?'} subTitle={'Discover and fix accessibility gaps on your site.'} btnText={'Audit Your Site'}/>
                </Grid>
            </Grid>
        </Box>
    );
};

export default page;
