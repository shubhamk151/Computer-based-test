import { useQuery } from "@tanstack/react-query";
import { getExams } from "../api/getExams";

export const useExams = () => {
  return useQuery({
    queryKey: ["exams"],
    queryFn: getExams,
  });
};
