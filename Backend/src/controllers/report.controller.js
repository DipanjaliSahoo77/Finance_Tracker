import { monthlyReport } from "../services/report.service.js";
import { success } from "../utils/response.js";

export const monthly = async (req, res) => {
  const [data] = await monthlyReport(req.user.id);
  success(res, "Report generated", data);
};
