"use client";
import * as React from "react";
import { Box, Container, Typography, Card, CardContent, Avatar, Rating, Stack } from "@mui/material";

// Simple testimonial type
export type Testimonial = {
  id: string;
  name: string;
  role?: string;
  avatar?: string;
  rating: number; // 1..5
  comment: string;
};

// Demo seed data
const SEED: Testimonial[] = [
  {
    id: "t1",
    name: "Amina Talaat",
    role: "Product Manager",
    avatar: "https://i.pravatar.cc/100?img=1",
    rating: 5,
    comment: "Exceptional experience. The team shipped fast and listened well.",
  },
  {
    id: "t2",
    name: "Mostafa Adel",
    role: "Frontend Engineer",
    avatar: "https://i.pravatar.cc/100?img=17",
    rating: 4,
    comment: "Clean components and easy integration with our Next.js app.",
  },
  {
    id: "t3",
    name: "Sara El-Sherif",
    role: "Marketing Lead",
    avatar: "https://i.pravatar.cc/100?img=11",
    rating: 5,
    comment: "Support is on point. They even suggested optimizations we hadn't considered.",
  },
];

export default function CustomerFeedbackSectionSimple() {
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Typography variant="h3" align="center" fontWeight={700} gutterBottom>
          What Our Customers Say
        </Typography>
        <Typography variant="h6" align="center"  paragraph>
          Real feedback from teams using our product.
        </Typography>

        <Stack direction="row" spacing={3} justifyContent="center">
          {SEED.map((t) => (
            <Card key={t.id} sx={{ flex: "1 1 0", maxWidth: "33%", borderRadius: 3 }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar src={t.avatar} alt={t.name} sx={{ width: 48, height: 48, mr: 2 }} />
                  <Box>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {t.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {t.role}
                    </Typography>
                  </Box>
                </Box>

                <Typography variant="body1" gutterBottom>
                  “{t.comment}”
                </Typography>
                <Rating value={t.rating} readOnly size="small" />
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
