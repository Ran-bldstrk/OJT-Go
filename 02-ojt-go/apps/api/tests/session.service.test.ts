import { sessionService } from "../src/modules/sessions/session.service";
test("tracks approved practicum minutes", () => { expect(sessionService.summary().approvedMinutes).toBe(240); });
