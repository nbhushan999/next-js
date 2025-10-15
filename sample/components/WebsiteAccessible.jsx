'use client';
import React, { useEffect, useState } from "react";
import { Typography, Button, TextField, InputAdornment, CircularProgress, FormControl, InputLabel, Box } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useRouter } from "next/navigation";
import { useAuth } from "../../AuthContext.js/AutoContext";
import { getDomainFromUrl } from "../../utils/utils";

const WebsiteAccessible = ({ mainTitle, subTitle, btnText }) => {
    const [formData, setFormData] = useState({ website: "" });
    const [loading, setLoading] = useState(false);
    const { websiteURlStore, reportTypeStore, readMode } = useAuth();
    const router = useRouter();

    const validateWebsite = (url) => {
        const domainPattern = /^https?:\/\/([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/[a-zA-Z0-9-\/]{2,})?$/;
        return domainPattern.test(url);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newFormData = { ...formData, [name]: value };
        if (name === "website") {
            const domainName = getDomainFromUrl(value);
            newFormData = { ...newFormData, website: domainName };
            newFormData.urlError = !validateWebsite(value);
        }
        setFormData(newFormData);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        websiteURlStore(formData?.website?.toLowerCase())
        reportTypeStore("ALL");
        setLoading(true);
        setFormData({})
        try {
            router.push("/audit-your-site");
        } catch (error) {
            alert("Failed to fetch insights. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }, []);

    return (
        <Box>
            {readMode ?
                <Box><Typography component={'h2'} sx={{ paddingLeft: readMode ? '10px !important' : 0 }}>{mainTitle}</Typography>
                    <Typography component={'p'} sx={{ paddingLeft: readMode ? '10px !important' : 0 }}>{subTitle}</Typography>
                    <Typography component={'p'} sx={{ paddingLeft: readMode ? '10px !important' : 0 }}>Enter Your Webiste URL in this TextField and click on {btnText}</Typography></Box>
                : <Grid className='letsFixWrap testimonialCard'
                    container
                    spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}
                    justifyContent="center"
                    alignItems="center"
                    alignContent={'center'}
                    flexDirection="column"
                    sx={{
                        textAlign: "center",
                        px: 2,
                        background:readMode ? 'none' : 'linear-gradient(180deg, #3591FF 19.03%, #056BCA 100%)'
                    }} >
                    <Typography
                        variant="h1"
                        component="h2"
                        sx={{
                            color: '#ffffff',
                            outline: "none",
                        }}
                        aria-label={mainTitle}>
                        <span aria-hidden={true}>
                            {mainTitle}
                        </span>
                    </Typography>
                    <Typography variant="" textAlign={'center'} component={'p'} fontWeight={500} sx={{ px: { xs: 2, sm: 4, md: 10, lg: 12, xl: 14 }, mb: { xs: 1, md: 2 }, color: "#ffff", fontSize: { xs: "20px", sm: "22px", md: "24px", lg: "28px", xl: "30px", xxl: "32px" } }}>{subTitle}</Typography>
                    <form
                        onSubmit={handleSubmit}
                        role="search"
                        aria-label="Search Form"
                        style={{ width: "100%" }}>
                        <FormControl sx={{ display: "flex", flexDirection: "row", justifyContent: "space-around" }}>
                            <InputLabel className="topInputBox" htmlFor="letsFixThem" sx={{ position: "absolute", left: "-9999px" }}>
                                Enter Your Website URL
                            </InputLabel>
                            <TextField
                                id="letsFixThem"
                                autoComplete="off"
                                fullWidth
                                name="website"
                                aria-label="Enter Your Webiste URL in this TextField"
                                value={formData?.website?.toLowerCase() ?? ""}
                                onChange={handleChange}
                                variant="outlined"
                                placeholder="Enter Website URL"
                                disabled={loading}
                                onPaste={(event) => {
                                    setTimeout(() => {
                                        handleChange(event)
                                    }, 20);
                                }}
                                error={formData?.website?.length > 1 && formData?.urlError}
                                sx={{
                                    maxWidth: { xs: "500px", lg: "664px" }, width: '100%', mt: 0,
                                    "& .MuiInputBase-input": {
                                        fontSize: { xs: "11px", sm: "12px", md: "14px" },
                                    },
                                    "& .MuiInputBase-root": {
                                        paddingRight: "0px",
                                        height: { xs: "45px", sm: "45px", md: "70px" },
                                        paddingLeft: "20px",
                                    },
                                    boxShadow: "0px 9.75px 9.75px -4.88px #5E93CA08",
                                }}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end" sx={{ maxHeight: '100%' }}>
                                                <Button className="auditSiteBtn"
                                                    edge="end"
                                                    variant="contained"
                                                    type="submit"
                                                    sx={{
                                                        whiteSpace: 'nowrap',
                                                        border: "none",
                                                        mr: { xs: "7px", md: '5%' },
                                                        py: 0, height: '80%',
                                                        borderRadius: "28px", position: 'relative', textTransform: 'none',
                                                    }}
                                                    disabled={!formData?.website || loading || formData?.urlError}
                                                    aria-live="polite">
                                                    {btnText}
                                                    {loading && <Box sx={{
                                                        position: 'absolute',
                                                        top: '50%',
                                                        left: '50%',
                                                        transform: 'translate(-50%, -50%)',
                                                        zIndex: 1,
                                                        opacity: 0.7,
                                                    }}>
                                                        <CircularProgress size={17} sx={{ marginLeft: "8px" }} /> </Box>}
                                                </Button>
                                            </InputAdornment>
                                        ),
                                    },
                                    htmlInput: { maxLength: 50 },
                                }}
                            />
                        </FormControl>
                        {formData?.website?.length > 1 && formData?.urlError ? (
                            <Typography
                                variant="body1"
                                textAlign='center'
                                aria-label="Please enter a valid Website URL"
                                component={"span"}
                                sx={{
                                    color: "#d32f2f",
                                    position: 'absolute',
                                    left: '0',
                                    right: '0',
                                }}>
                                <div aria-hidden={true}>
                                    Please enter a valid Website URL.
                                </div>
                            </Typography>
                        ) : (
                            ""
                        )}
                    </form>
                </Grid>}
        </Box>

    );
};

export default WebsiteAccessible;