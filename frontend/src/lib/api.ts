// Thin client for the FastAPI backend. All business logic lives on the server.
export type Band = "safer" | "competitive" | "ambitious" | "beyond" | null;

export type Route = {
  quota: string; seat_type: string; gender_pool: string; gender_pool_label?: string; rank_used: number; rank_list: string; band: Band;
  low_closing?: number | null; high_closing?: number | null; latest_year?: number | null; latest_closing?: number | null;
  years_used?: number[]; explanation: string; quota_reason: string; seats?: number | null;
};
export type Component = { key: string; label: string; weight: number; score: number | null; note: string };
export type Ranking = { framework: string; category: string; year: number; rank: number; score: number | null; verification_status: string; source_name: string; source_url: string };
export type Placement = {
  scope: string; scope_label: string; cohort_label: string; reporting_definition: string; graduation_year: number; eligible_students: number | null;
  graduating_students: number | null; students_placed: number | null; higher_studies_students: number | null; median_salary_inr: number | null;
  average_salary_inr: number | null; verification_status: string; notes: string | null; source_title: string; source_url: string; source_page: number | null;
  total_students: number | null; base_students: number | null; base_label: string | null; salary_basis: string | null;
};
export type BranchOutcome = {
  programme_id: number; programme: string; graduation_year: number; students_placed: number | null; base_students: number | null; base_label: string | null;
  total_students: number | null; median_salary_inr: number | null; average_salary_inr: number | null; salary_basis: string | null; source_title: string; source_url: string;
  source_page: number | null; verification_status: string; notes: string | null;
};
export type Careers = {
  branch_outcomes: BranchOutcome[];
  outcome_mix: { graduation_year: number; graduating_students: number | null; students_placed: number | null; higher_studies_students: number | null; source_title: string; source_url: string }[];
  sectors: { academic_year: string; cohort_label: string; total: number; items: { sector: string; students: number; percent: number }[]; source_title: string; source_url: string; source_page: number | null } | null;
  recruiters: { academic_year: string; count: number; companies: string[]; note: string; source_title: string; source_url: string } | null;
  alumni: { status: string; sample_size: number; minimum: number; founders?: number; occupations?: { label: string; people: number }[]; employers?: { label: string; people: number }[]; caveat: string; source_title: string; source_url: string; retrieved_at: string } | null;
  not_available: string;
};
export type Fee = {
  academic_year: string; seat_type_group: string; annual_complete_inr: number | null; annual_known_inr?: number | null; annual_tuition_inr: number | null; annual_hostel_inr: number | null;
  annual_mess_inr: number | null; annual_other_inr: number | null; one_time_inr: number | null; refundable_deposit_inr: number | null;
  payable_at_admission_inr: number | null; verification_status: string; notes: string | null; source_title: string; source_url: string; source_page: number | null;
};
export type Quality = { score: number | null; coverage: number; status: string; components: Component[] };
export type AcademicYear = { academic_year: string; phd_graduated?: number | null; sponsored_projects?: number | null; sponsored_amount_inr?: number | null; consultancy_amount_inr?: number | null; patents_published?: number | null; patents_granted?: number | null; library_spend_inr?: number | null; equipment_spend_inr?: number | null };
export type Academics = {
  scope_note: string;
  teaching: { students_total: number | null; faculty_regular: number | null; students_per_regular_faculty: number | null; note: string } | null;
  experience: { faculty_with_phd: number | null; phd_share: number | null; median_experience_years: number | null; professors: number | null; associate_professors: number | null; assistant_professors: number | null } | null;
  availability: { faculty_listed: number | null; faculty_current: number | null; faculty_regular: number | null; faculty_other_current: number | null; note: string } | null;
  research: { phd_students: number | null; note: string; years: AcademicYear[] } | null;
  resources: { note: string; years: AcademicYear[] } | null;
  publications: { works_count: number | null; cited_by_count: number | null; h_index: number | null; note: string; verification_status: string; source_url: string; source_title: string; retrieved: string } | null;
  scores: { faculty: number | null; research: number | null; cohort_size?: number; note?: string };
  source: { title: string; url: string; submission_year: number; category: string; verification_status: string; issues: string | null } | null;
};
export type AssistantFact = { text: string; source_title: string | null; source_url: string | null; year: number | string | null; verification_status: string | null };
export type AssistantAnswer = { tool: string; summary: string; facts: AssistantFact[]; reasoning: string[]; gaps: string[]; needs_profile: boolean; uses_ai_model: boolean; examples: string[] };
export type InstitutionRef = { slug: string; short_name: string; official_name?: string; type: string; city: string | null; state: string; campus_note?: string };

export type Option = {
  programme_id: number; programme: string; degree: string | null; duration_years: number | null; branch_family: string; branch_label: string;
  institution: InstitutionRef; band: Band; standing: number; best_route: Route; other_routes: Route[]; quality: Quality;
  suitability: { score: number | null; coverage: number; components: Component[] };
  ranking: Ranking | null; placements: Placement[]; fee: Fee | null;
  strengths: string[]; weaknesses: string[]; data_gaps: string[]; why: string[];
  earlier_names?: { name: string; until: number }[]; total_seats?: number | null;
  academics?: { students_per_regular_faculty: number | null; phd_share: number | null; faculty_regular: number | null } | null;
};
export type Recommendations = {
  engine_version: string; data_year?: number; history_window?: [number, number]; counts: Record<string, number>;
  excluded?: Record<string, number>; warnings: string[]; missing_ranks?: string[]; state_routes?: { code: string; name: string; note: string }[]; options: Option[]; result_hash?: string; csab?: CsabLeads | null;
};
export type Meta = {
  states: string[]; branch_families: Record<string, string>; career_options: Record<string, string>; career_mapped: string[];
  default_priorities: Record<string, number>; suitability_labels: Record<string, string>; quality_labels: Record<string, string>;
  quality_weights: Record<string, number>; latest_data_year: number; engine_version: string; institute_types: Record<string, string>;
  latest_round?: { year: number; round: number; is_final_round: boolean; fetched_at: string | null } | null;
};
export type Profile = {
  category: string; gender: string; is_pwd: boolean; eligibility_state: string; class12_status: string;
  main: Record<string, number | null>; advanced: Record<string, number | null>; advanced_qualified: boolean;
  preferred_branches: string[]; acceptable_branches: string[]; avoid_branches: string[]; preferred_types: string[];
  preferred_states: string[]; career_goals: string[]; annual_budget_inr: number | null; priorities: Record<string, number>;
  branch_vs_institute?: "balanced" | "branch" | "institute";
};
export type InstitutionListItem = {
  slug: string; short_name: string; official_name: string; type: string; city: string | null; state: string; is_pilot: boolean;
  programme_count: number; ranking: Ranking | null; completeness: { percent: number; fields: Record<string, boolean> };
};
export type ProgrammeSummary = { id: number; name: string; degree: string | null; duration_years: number | null; branch_family: string; branch_label: string; last_seen_year: number | null; currently_offered: boolean };
export type InstitutionDetail = {
  slug: string; short_name: string; official_name: string; type: string; city: string | null; state: string; website: string | null;
  is_pilot: boolean; location_verification: string; aliases: string[]; rankings: Ranking[]; quota_states: Record<string, string[]>;
  institution_placements: Placement[]; fee: Fee | null; programmes: ProgrammeSummary[]; completeness: { percent: number; fields: Record<string, boolean> }; careers: Careers; academics: Academics | null;
  connect?: Connect;
};
export type ConnectChannel = {
  kind: "admissions_contact" | "alumni_office" | "alumni_association" | "student_alumni_cell" | "mentorship" | "open_house"; kind_label: string; name: string; url: string;
  for: "prospective" | "admitted" | "alumni"; what: string; email: string | null; source: string; checked: string;
};
export type Connect = { status: "listed" | "not_yet"; checked: string; channels: ConnectChannel[] };
export type ProgrammeDetail = {
  id: number; name: string; degree: string | null; duration_years: number | null; branch_family: string; branch_label: string; required_paper: string;
  institution: InstitutionRef; available_seats: { seat_type: string; quota: string; gender_pool: string }[];
  placements: Placement[]; ranking: Ranking | null; fee: Fee | null; academics: Academics | null;
};
export type CutoffPoint = {
  year: number; round: number; is_final_round: boolean; quota: string; rank_list: string; opening_rank: number | null; closing_rank: number | null;
  is_preparatory: boolean; raw_closing: string; source_title: string; source_url: string; fetched_at: string;
};
export type ComparisonItem = {
  programme_id: number; programme: string; degree: string | null; duration_years: number | null; branch_label: string; branch_family: string;
  institution: InstitutionRef; reference_cutoff: { year: number; quota: string; closing_rank: number; rank_list: string; source_url: string; source_title: string } | null;
  ranking: Ranking | null; placements: Placement[]; fee: Fee | null; course_cost?: CourseCost | null; quality: Quality; data_gaps: string[];
  student_route: Route | null; suitability: { score: number | null; coverage: number; components: Component[] } | null; careers: Careers; academics: Academics | null;
};
export type CourseCost = { status: "complete" | "at_least"; years: number; annual_inr: number; one_time_inr: number; total_inr: number; academic_year: string; seat_type_group: string; missing: string[] };
export type Comparison = { items: ComparisonItem[]; trade_offs: string[]; note: string };
export type RankEstimate = {
  percentile: number; exam_year: number; rank_low: number; rank_high: number; rank_list: string; candidates_note: string;
  method: string[]; warnings: string[]; sources: { year: number; url: string }[]; version: string;
};
export type BuiltItem = { position: number; programme_id: number; programme: string; degree?: string | null; duration_years?: number | null; institution: string; institution_slug: string; band: Band; reason: string; explanation: string };
export type BuiltList = { items: BuiltItem[]; counts: Record<string, number>; order: "top" | "fit"; size: number; safety_net: number; stop_reason: string; notes: string[]; data_year: number | null };
export type RoundYear = { year: number; closing_at_round: number | null; round_used: number | null; final_closing: number | null; reached_by_final: boolean };
export type HigherChoice = {
  position: number; programme_id: number; programme: string | null; institution: string; same_institute: boolean; band: Band | null;
  years: RoundYear[]; reached_years: number; opened_later_years: number; status: "often" | "sometimes" | "not_seen" | "no_history"; rank_used?: number;
  route?: { seat_type: string; quota: string; gender_pool: string };
};
export type RoundAdvice = {
  round: number; final_round: number; data_year: number; allotted: { programme_id: number; programme: string | null; institution: string; position: number };
  higher_choices: HigherChoice[]; suggestion: "freeze" | "float" | "slide"; why: string; options: Record<string, string>; cautions: string[];
};
export type DataSource = { key: string; name: string; publisher: string; url: string; tier: string; access_method: string; access_status: string; terms_note: string | null; documents: number; last_checked_at: string | null };
export type Completeness = {
  institutions: number; programmes: number; cutoff_records: number; cutoff_years: number[]; coverage: Record<string, number>; not_yet_collected: string[];
  detail?: Record<string, number>; by_type?: Record<string, { institutions: number; nirf_rank: number; placements: number; fees: number; faculty: number }>;
};
export type CsabLead = {
  programme_id: number; programme: string; degree: string | null; duration_years?: number | null; branch_label: string; institution: InstitutionRef; year: number; round: number; quota: string;
  seat_type: string; gender_pool_label: string; closing_rank: number; source_title: string; source_url: string;
};
export type CsabLeads = { count: number; rank_used: number; note: string; options: CsabLead[] };

export class ApiError extends Error {}

function apiBase(): string {
  if (typeof window !== "undefined") return "";
  return process.env.API_BASE_URL ?? "http://127.0.0.1:8400";
}

function describeError(detail: unknown): string {
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail) && detail.length) {
    return detail.map((d: { msg?: string }) => (d.msg ?? "Invalid input").replace(/^Value error, /, "")).join(" ");
  }
  return "Something went wrong. Please try again.";
}

// Server-rendered pages share one server address, so they reuse answers for an hour rather than
// counting every visitor against the API's rate limit. The data only changes on a new deployment.
function freshness(): RequestInit {
  return typeof window === "undefined" ? ({ next: { revalidate: 3600 } } as RequestInit) : { cache: "no-store" };
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBase()}/api/v1${path}`, { ...freshness(), headers: { "Content-Type": "application/json" }, ...init });
  } catch {
    throw new ApiError("The data service could not be reached. Please try again shortly.");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new ApiError(describeError(body.detail));
  }
  return response.json();
}

export const post = <T,>(path: string, body: unknown) => api<T>(path, { method: "POST", body: JSON.stringify(body) });

export const inr = (value: number | null | undefined) =>
  value == null ? "Data not available" : new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
export const num = (value: number | null | undefined) => (value == null ? "—" : value.toLocaleString("en-IN"));

export type RoiResult = {
  costs: { annual_cost: number; annual_after_scholarship: number; total_cost: number; total_excluding_refundable: number }; funding_gap: number;
  loan: { loan_amount: number; interest_during_moratorium: number; balance_at_repayment: number; monthly_emi: number; total_repaid: number; total_interest: number };
  scenarios: { name: string; annual_ctc: number; monthly_take_home: number; emi_share_of_take_home: number | null; illustrative_payback_years: number | null; emi_warning: boolean }[];
  assumptions: { low_factor: number; high_factor: number; take_home_share: number; repayment_share: number; low_is_assumed: boolean; high_is_assumed: boolean }; warning: string;
};
export type FinancialDefaults = { programme_id: number; programme: string; institution: string; years: number | null; fee: Fee | null; median: Placement | null };
export type PreferenceItem = {
  position: number; programme_id: number; programme?: string; degree?: string | null; branch_label?: string; institution?: { slug: string; short_name: string; type: string; state: string };
  status: string; band: Band; routes?: { seat_type: string; quota: string; gender_pool: string; band: Band; explanation: string; rank_used: number; rank_list: string }[]; issues: string[];
};
export type PreferenceAnalysis = { items: PreferenceItem[]; order_preserved: boolean; advice: string[]; counts: Record<string, number>; rules: string[]; data_year: number };
export type ReportOption = {
  position: number; programme_id: number; programme: string; degree: string | null; duration_years: number | null; branch_plain: string;
  institution: { short_name: string; official_name: string; type: string; city: string | null; state: string };
  admission: { title: string; text: string; band: Band; routes: { seat_type: string; quota: string; rank_used: number; rank_list: string; explanation: string }[]; issues: string[] };
  ranking: Ranking | null; placement_highlight: Placement | null; placements: Placement[]; fee: Fee | null; known_annual: number | null; academics: Academics | null;
  loan: { known_total: number; complete: boolean; terms: RoiResult["loan"]; scenarios: RoiResult["scenarios"] } | null; careers: Careers; risks: string[];
};
export type ParentReport = {
  generated_on: string; data_year: number; student: { category: string; state: string; is_pwd: boolean; main_rank: number | null; main_category_rank: number | null; advanced_rank: number | null; goals: string[]; preferred_branches: string[] };
  options: ReportOption[]; advice: string[]; glossary: [string, string][]; rules: string[]; limits: string[];
};
