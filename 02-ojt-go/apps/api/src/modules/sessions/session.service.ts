import { sessionRepository } from "./session.repository";
export const sessionService = { summary: () => ({ sessions: sessionRepository.list(), approvedMinutes: sessionRepository.approvedMinutes() }) };
