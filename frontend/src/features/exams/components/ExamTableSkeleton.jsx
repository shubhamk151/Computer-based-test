import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function ExamTableSkeleton() {
  return (
    <>
      {[...Array(10)].map((_, idx) => (
        <tr key={idx} className="border-b">
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="80%" />
          </td>
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="70%" />
          </td>
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="60%" />
          </td>
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="50%" />
          </td>
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="50%" />
          </td>
          <td className="px-6 py-4 text-sm">
            <Skeleton height={20} width="60%" />
          </td>
        </tr>
      ))}
    </>
  );
}
