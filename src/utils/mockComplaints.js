import { getAccessToken, BASE_URL, USE_MOCK_DATA } from "./api";
import { mockComplaints, mockDelay } from "./mockData";

let nextMockId = 106; // for new complaints added during mock mode

export const getComplaints = async (view = "reported_by_me") => {
  if (USE_MOCK_DATA) {
    const filtered =
      view === "against_me"
        ? mockComplaints.filter((c) => c.respondent_id === 1)
        : mockComplaints.filter((c) => c.reporter_id === 1);
    return mockDelay(filtered);
  }

  const token = await getAccessToken();
  const res = await fetch(`${BASE_URL}/api/v1/app/complaints?view=${view}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch complaints");
  }
  const json = await res.json();
  console.log("getComplaints response shape:", json);
  return json.data ?? json.results ?? json;
};

export const addComplaint = async (complaint) => {
  const visibilityMap = {
    hr: "hr",
    "line manager": "line_manager",
    both: "both",
  };

  const payload = {
    category: complaint.submittedTo === "an employee" ? "employee" : "general",
    complaint_type: complaint.complaintType,
    description: complaint.description,
    visibility: visibilityMap[complaint.recipient],
  };

  if (complaint.submittedTo === "an employee") {
    payload.respondent_id = complaint.filedAgainstId;
    payload.incident_date = complaint.date
      ? new Date(complaint.date).toISOString().split("T")[0]
      : null;
    payload.frequency =
      complaint.frequency === "repeated behaviour"
        ? "repeat_behavior"
        : "one_time";
    if (payload.frequency === "repeat_behavior" && complaint.occurrenceCount) {
      payload.occurrence_count = complaint.occurrenceCount;
    }
    if (complaint.witnessId) {
      payload.witness_ids = [complaint.witnessId];
    }
  }

  console.log("Submitting complaint payload:", payload);

  if (USE_MOCK_DATA) {
    const newComplaint = {
      id: nextMockId++,
      ...payload,
      status: "Pending",
      stage: "N/A",
      decision: "N/A",
      reporter_id: 1,
      created_at: new Date().toISOString(),
    };
    mockComplaints.unshift(newComplaint);
    return mockDelay({ data: newComplaint });
  }

  const token = await getAccessToken();
  const res = await fetch(`${BASE_URL}/api/v1/app/complaints`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => null);
    console.error("Complaint submission rejected:", errorBody);
    throw new Error("Failed to submit complaint");
  }

  return res.json();
};

export const getComplaintsAgainstEmployee = async () => {
  return getComplaints("against_me");
};

export const getComplaintTaggedToHr = async () => {
  if (USE_MOCK_DATA) {
    const filtered = mockComplaints.filter(
      (c) => c.visibility === "hr" || c.visibility === "both",
    );
    return mockDelay(filtered);
  }

  const token = await getAccessToken();
  const res = await fetch(`${BASE_URL}/api/v1/app/complaints`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch complaints tagged to Hr");
  }
  const json = await res.json();
  return json.data ?? json.results ?? json;
};

export const deleteComplaint = async () => {
  throw new Error("Delete is not yet supported by the backend.");
};
