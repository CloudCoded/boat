import getReportService from "@/services/api/report.service";
import { useQuery } from "@tanstack/react-query";

export const useGetDownload = () => {
    return useQuery({
        queryKey: ["report"],
        queryFn: getReportService.getReport,
        enabled: false
    })


}