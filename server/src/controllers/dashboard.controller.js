import * as dashboardService from "../services/dashboard.service.js";

export async function getDashboardInfo(req,res){
  const userId = req.user._id;
  const result = await dashboardService.getDashboardInfo(userId);
  return res.status(200).json(result);
}