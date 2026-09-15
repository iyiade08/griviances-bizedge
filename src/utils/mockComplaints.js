import { getAccessToken, BASE_URL, USE_MOCK_DATA } from "./api";
import { mockComplaints, mockDelay } from "./mockData";

let nextMockId = 301; // for new complaints added during mock mode

const complaintTypeLabels = {
  ABUSIVE_CONDUCT: "Abusive conduct",
  AMBIGUOUSLY_DEFINED_EMPLOYEE_ROLE: "Ambiguously defined employee role",
  ASSAULT: "Assault",
  DISCRIMINATION: "Discrimination",
  DISCONNECT_WITH_LINE_MANAGER: "Disconnect with line manager",
  FALSIFICATION_OF_DOCUMENT: "Falsification of Document",
  FAVOURITISM: "Favouritism",
  HEALTH_SAFETY_REGULATIONS: "Violation of health and safety regulations",
  HOSTILE_WORK_ENVIRONMENT: "Hostile work environment",
  INABILITY_TO_PRIORITIZE: "Inability to prioritize",
  INSUBORDINATION: "Insubordination",
  INTOXICATION: "Intoxication",
  NOT_ENOUGH_PERSONAL_TIME_OFF: "Not enough personal time off",
  OTHER: "Other",
  OTHERS: "Others",
  SEXUAL_ASSAULT: "Sexual Assault",
  SEXUAL_HARASSMENT: "Sexual Harassment",
  SLOW_RESPONSE_TO_WORK_REQUESTS: "Slow response to work requests",
  THEFT: "Theft",
  UNSUSTAINABLE_WORKLOAD: "Unsustainable Workload",
};

const toTitleCase = (value) =>
  value
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export const formatComplaintType = (value) => {
  if (!value) return "N/A";
  if (complaintTypeLabels[value]) return complaintTypeLabels[value];
  if (value.includes("_")) return toTitleCase(value);
  return value;
};

export const formatComplaintDate = (value) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" });
  return `${day} ${month}, ${date.getFullYear()}`;
};

export const normalizeComplaint = (complaint) => {
  const incidentDate =
    complaint.incident_date || complaint.incidentDate || complaint.date;
  const reportedDate =
    complaint.dateReported ||
    complaint.date_reported ||
    complaint.created_at ||
    incidentDate;
  const witnessNames =
    complaint.witness ||
    complaint.witness_name ||
    complaint.witness_names ||
    complaint.witnesses;

  return {
    ...complaint,
    dateReported: formatComplaintDate(reportedDate),
    dateOfComplaint: formatComplaintDate(incidentDate || reportedDate),
    complaintType: formatComplaintType(
      complaint.complaintType || complaint.complaint_type,
    ),
    filedAgainst:
      complaint.filedAgainst ||
      complaint.respondent_name ||
      complaint.respondent?.full_name ||
      complaint.respondent?.name ||
      "N/A",
    witness: Array.isArray(witnessNames)
      ? witnessNames.map((witness) => witness.full_name || witness.name).join(", ")
      : witnessNames || "N/A",
    status: complaint.status || "N/A",
    stage: complaint.stage || "N/A",
    decision: complaint.decision || "N/A",
  };
};

export const getComplaints = async (view = "reported_by_me") => {
  if (USE_MOCK_DATA) {
    const filtered =
      view === "against_me"
        ? mockComplaints.filter((c) => c.respondent_id === 1)
        : mockComplaints.filter((c) => c.reporter_id === 1);
    return mockDelay(filtered.map(normalizeComplaint));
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
  const complaints = json.data ?? json.results ?? json;
  return Array.isArray(complaints)
    ? complaints.map(normalizeComplaint)
    : complaints;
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

  if (complaint.date) {
    payload.incident_date = new Date(complaint.date).toISOString().split("T")[0];
  }

  if (complaint.submittedTo === "an employee") {
    payload.respondent_id = complaint.filedAgainstId;
    payload.frequency =
      complaint.frequency === "repeat_behavior" ||
      complaint.frequency === "repeated behaviour"
        ? "repeat_behavior"
        : "one_time";
    if (payload.frequency === "repeat_behavior" && complaint.occurrenceCount) {
      payload.occurrence_count = complaint.occurrenceCount;
    }
    if (complaint.witnessIds?.length) {
      payload.witness_ids = complaint.witnessIds;
    } else if (complaint.witnessId) {
      payload.witness_ids = [complaint.witnessId];
    }
  }

  if (complaint.documents?.length) {
    payload.documents = complaint.documents;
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
    return mockDelay({ data: normalizeComplaint(newComplaint) });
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
    return mockDelay(filtered.map(normalizeComplaint));
  }

  const token = await getAccessToken();
  const res = await fetch(`${BASE_URL}/api/v1/app/complaints`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error("Failed to fetch complaints tagged to Hr");
  }
  const json = await res.json();
  const complaints = json.data ?? json.results ?? json;
  return Array.isArray(complaints)
    ? complaints.map(normalizeComplaint)
    : complaints;
};

export const deleteComplaint = async () => {
  throw new Error("Delete is not yet supported by the backend.");
};
