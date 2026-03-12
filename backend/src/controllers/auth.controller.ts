import { z } from "zod";

import { authenticateUser } from "../services/auth.service";
import { asyncHandler } from "../utils/async-handler";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const loginController = asyncHandler(async (request, response) => {
  const payload = loginSchema.parse(request.body);
  const result = await authenticateUser(payload);

  response.status(200).json(result);
});
