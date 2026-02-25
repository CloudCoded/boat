import api from "../BaseUrl";

const getReport = () => {
    return api.get("/new/reports"
        , {
        responseType: "blob",
    }
)
}

const getReportService = {
    getReport
}

export default getReportService