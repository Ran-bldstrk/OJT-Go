import type { PracticumSession } from "./session.entity";
const sessions: PracticumSession[] = [{ id: "session-demo-001", studentAlias: "student-7f42", supervisorId: "sup-001", minutes: 240, status: "approved" }];
export const sessionRepository = { list: () => sessions, approvedMinutes: () => sessions.filter((s) => s.status === "approved").reduce((sum, s) => sum + s.minutes, 0) };
