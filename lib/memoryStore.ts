type SignupPayload = Record<string, string> & { role: "student" | "teacher" };

export const memoryStore = {
  signups: [] as SignupPayload[],
  purchases: [] as Record<string, string>[],
  resetRequests: [] as { username: string; status: string }[],
  notices: [] as Record<string, string>[],
  attendance: [] as Record<string, string>[]
};
