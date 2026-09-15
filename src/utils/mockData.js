// Centralized mock data — matches the real API's response shapes.
// Flip USE_MOCK_DATA to false in api.js / mockComplaints.js once the backend is back.

export const mockUser = {
  id: 1,
  username: "bob",
  first_name: "Bob",
  last_name: "Johnson",
  email: "bob@bizedge.com",
  is_hr: false,
};

export const mockEmployees = [
  { id: 1, name: "Rebekah Ayilah", email: "rebekah@bizedge.com" },
  { id: 2, name: "John Thomas", email: "john@bizedge.com" },
  { id: 3, name: "Mobunta Thulani", email: "mobunta@bizedge.com" },
  { id: 4, name: "Samuel Bella", email: "samuel@bizedge.com" },
  { id: 5, name: "Grace Okafor", email: "grace@bizedge.com" },
];

export const mockComplaints = [
  {
    id: 101,
    category: "employee",
    complaint_type: "Sexual Assault",
    description: "Reported incident during work hours.",
    visibility: "hr",
    status: "Pending",
    stage: "N/A",
    decision: "N/A",
    respondent_id: 2,
    respondent_name: "John Thomas",
    reporter_id: 1,
    incident_date: "2023-06-12",
    frequency: "one_time",
    created_at: "2023-06-12T09:00:00Z",
  },
  {
    id: 102,
    category: "general",
    complaint_type: "Violation of health and safety",
    description: "Unsafe equipment on the 3rd floor.",
    visibility: "hr",
    status: "Open",
    stage: "Investigation",
    decision: "N/A",
    respondent_id: null,
    respondent_name: "N/A",
    reporter_id: 1,
    incident_date: "2022-09-02",
    frequency: "one_time",
    created_at: "2022-09-02T09:00:00Z",
  },
  {
    id: 103,
    category: "employee",
    complaint_type: "Hostile work environment",
    description: "Ongoing hostility from a colleague.",
    visibility: "both",
    status: "Open",
    stage: "Resolution",
    decision: "Dismissed",
    respondent_id: null,
    respondent_name: "N/A",
    reporter_id: 1,
    incident_date: "2022-08-12",
    frequency: "repeat_behavior",
    occurrence_count: 3,
    created_at: "2022-08-12T09:00:00Z",
  },
  {
    id: 104,
    category: "employee",
    complaint_type: "Theft",
    description: "Missing equipment from storage.",
    visibility: "line_manager",
    status: "Open",
    stage: "Investigation",
    decision: "N/A",
    respondent_id: 3,
    respondent_name: "Rebekah Ayilah",
    reporter_id: 1,
    incident_date: "2021-12-12",
    frequency: "one_time",
    created_at: "2021-12-12T09:00:00Z",
  },
  {
    id: 105,
    category: "employee",
    complaint_type: "Sexual Harassment",
    description: "Inappropriate comments in meetings.",
    visibility: "hr",
    status: "Closed",
    stage: "Resolution",
    decision: "Suspension",
    respondent_id: 4,
    respondent_name: "Mobunta Thulani",
    reporter_id: 1,
    incident_date: "2021-06-12",
    frequency: "one_time",
    created_at: "2021-06-12T09:00:00Z",
  },
];

// Simulates real network latency so loading states (spinners, skeletons)
// still get exercised during dev/demo.
export const mockDelay = (data, ms = 400) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));
