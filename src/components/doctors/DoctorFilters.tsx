interface Props {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;

  specialty: string;

  setSpecialty: React.Dispatch<React.SetStateAction<string>>;
}

function DoctorFilters({ search, setSearch, specialty, setSpecialty }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      <input
        type="text"
        placeholder="Search doctors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <select
        value={specialty}
        onChange={(e) => setSpecialty(e.target.value)}
        className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Specialties</option>

        <option value="Cardiology">Cardiology</option>

        <option value="Dermatology">Dermatology</option>

        <option value="Neurology">Neurology</option>

        <option value="Orthopedic">Orthopedic</option>
      </select>
    </div>
  );
}

export default DoctorFilters;
