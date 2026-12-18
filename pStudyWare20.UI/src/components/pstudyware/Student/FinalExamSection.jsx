import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Typography,
  Box,
  Button,
  CircularProgress,
} from "@mui/material";
import {
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
} from "@mui/icons-material";
import {
  adminSessionListHeaderBarSx,
  adminSessionListTitleSx,
} from "../styles/applicationSurfaces";

import { FINAL_EXAM_PATH } from "../../../utils/studentChapterRouting";
const sectionTitle = "Final Exam Information";

const noticePanelSx = (variant) => ({
  mb: 1.5,
  p: 2,
  borderRadius: 1,
  display: "flex",
  gap: 1.5,
  alignItems: "flex-start",
  backgroundColor: variant === "warning" ? "#fff4e5" : "#fdeded",
  border: `1px solid ${variant === "warning" ? "#ffcc80" : "#ef9a9a"}`,
  color: variant === "warning" ? "#663c00" : "#5f2120",
});

const ExamNoticePanel = ({ variant, children }) => (
  <Box sx={noticePanelSx(variant)}>
    <WarningIcon sx={{ mt: 0.25, flexShrink: 0 }} />
    <Box>{children}</Box>
  </Box>
);

const FinalExamSection = ({ loading = false }) => {
  return (
    <Box className="final-exam-information" sx={{ width: "100%" }}>
      <Box sx={adminSessionListHeaderBarSx}>
        <Typography variant="subtitle1" component="div" sx={adminSessionListTitleSx}>
          {sectionTitle}
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", p: 1.5 }}>
          <CircularProgress size={32} />
        </Box>
      ) : (
        <>
      <ExamNoticePanel variant="warning">
        <Typography variant="body1" sx={{ mb: 0.75, fontWeight: 600 }}>
          Onsite Students
        </Typography>
        <Typography variant="body2">
          The Fall Semester Onsite Final Exam for Agoura Math Circle is scheduled
          for Saturday, December 19, 2026, from 2 PM to 4 PM PST. It will be held
          in person at El Camino Real High School in Woodland Hills. It is mandatory for all
          students. By participating in the final exam, you will receive priority
          in the next semester&apos;s registration process.
        </Typography>
      </ExamNoticePanel>

      <ExamNoticePanel variant="error">
        <Typography variant="body1" sx={{ mb: 0.75, fontWeight: 600 }}>
          Online Students
        </Typography>
        <Typography variant="body2" sx={{ mb: 0.75 }}>
          The Fall Semester Online Final Exam for Agoura Math Circle is scheduled
          for Saturday, December 19, 2026, from 2 PM to 4 PM PST. The final exam
          will be conducted online via Zoom.
        </Typography>
        <Typography variant="body2" sx={{ mb: 0.75 }}>
          The meeting information can be found on your dashboard, so please make
          sure to join the Zoom meeting at least 15 minutes prior to the start
          time. The exam is mandatory for all students. By participating in the
          final exam, you will receive priority in the next semester&apos;s
          registration process.
        </Typography>
        <Typography variant="body2" sx={{ mb: 0.75 }}>
          Students with the top three scores in each class will receive awards.
          The final exam will cover only material from the Fall Semester,
          including class materials, homework, and quiz questions. You will
          not have access to any previous materials during the exam period.
        </Typography>
        <Typography variant="body2">
          Spring 2027 registration will open during the last week of December
          2026. You will receive an email notification when registration opens.
        </Typography>
      </ExamNoticePanel>

      <Box sx={{ textAlign: "center", mb: 0.75 }}>
        <Button
          className="final-exam-launch-btn"
          variant="contained"
          size="large"
          component={RouterLink}
          to={FINAL_EXAM_PATH}
          startIcon={<AssignmentIcon sx={{ color: "#ffffff" }} />}
          sx={{
            backgroundColor: "#174a10",
            "&:hover": {
              backgroundColor: "#0f3310",
              color: "#ffffff",
            },
            px: 4,
            py: 1,
            fontSize: "0.9375rem",
            fontWeight: 600,
            textTransform: "none",
            color: "#ffffff",
            textDecoration: "none",
            boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
          }}
        >
          Click - Final Exam
        </Button>
      </Box>
        </>
      )}
    </Box>
  );
};

export default FinalExamSection;
