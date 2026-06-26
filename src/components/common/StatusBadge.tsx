interface Props {
  status: string;
}

function StatusBadge({ status }: Props) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${
        status === "booked"
          ? "bg-green-100 text-green-600"
          : "bg-red-100 text-red-600"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
