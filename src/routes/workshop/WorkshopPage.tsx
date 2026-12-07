import { Box, Card, CardContent, CardMedia, Container, Grid, Typography } from "@mui/material";
import { pieces } from "./pieces";

export const WorkshopPage = () => {
  return (
    <Container maxWidth="lg" sx={{ pt: 8, pb: 10 }}>
      <Box sx={{ textAlign: `center`, mb: 6 }}>
        <Typography variant="h3" component="h1" sx={{ mb: 1.5 }}>
          The workshop
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: `auto` }}>
          Things I&apos;ve created from trees, including the tools and jigs that help me branch out into the next ones.
        </Typography>
      </Box>
      <Grid container spacing={3} sx={{ justifyContent: `center` }}>
        {pieces.map((piece) => (
          <Grid key={piece.title} size={{ xs: 12, md: 6 }}>
            <Card elevation={0} sx={{ height: `100%` }}>
              {/* Contained, not cropped: the photos mix portrait and landscape and the whole piece should show. */}
              <CardMedia
                component="img"
                image={piece.photo}
                alt={piece.photoDescription}
                loading="lazy"
                sx={{ height: 360, objectFit: `contain`, bgcolor: `black` }}
              />
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
                  {piece.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {piece.story}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};
